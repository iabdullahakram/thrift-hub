"""One job per invocation; local operator controls free quota and retries."""
import argparse
import json
import os
import subprocess
import sys
import tempfile
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlencode, quote, urlparse
from urllib.request import Request, build_opener, HTTPRedirectHandler
from uuid import UUID

from .pipelines.glb import inspect_glb, MAX_BYTES

class RejectRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        raise ValueError("Unexpected backend redirect")


def now():
    return datetime.now(timezone.utc).isoformat()


class Backend:
    def __init__(self):
        self.url = os.environ["SUPABASE_URL"].rstrip("/")
        parsed = urlparse(self.url)
        if parsed.scheme != "https" or not parsed.hostname or not parsed.hostname.endswith(".supabase.co") or parsed.path:
            raise ValueError("Expected hosted Supabase HTTPS URL")
        self.key = os.environ["SUPABASE_WORKER_SECRET"]
        self.headers = {"apikey": self.key}
        if self.key.startswith("eyJ"):
            self.headers["Authorization"] = "Bearer " + self.key

    def call(self, method, path, body=None, content_type="application/json", limit=MAX_BYTES):
        headers = {**self.headers, "Content-Type": content_type, "Prefer":"return=representation"}
        request = Request(self.url + path, data=body, headers=headers, method=method)
        with build_opener(RejectRedirect()).open(request, timeout=30) as response:
            data = response.read(limit + 1)
        if len(data) > limit:
            raise ValueError("Response exceeds limit")
        return data

    def rows(self, table, params, method="GET", body=None):
        raw = self.call(method, "/rest/v1/" + table + "?" + urlencode(params), json.dumps(body).encode() if body is not None else None)
        return json.loads(raw) if raw else []

    def update(self, job, expected, fields):
        return self.rows("listing_3d_jobs", {"id":"eq."+job["id"],"status":"eq."+expected}, "PATCH", fields)

    def source_is_current(self, job):
        listings = self.rows("listings", {"id":"eq."+job["listing_id"],"seller_id":"eq."+job["seller_id"],"select":"photo_paths,status"})
        return bool(listings and listings[0]["status"] != "archived" and job["source_path"] in listings[0]["photo_paths"])

    def download_source(self, job):
        return self.call("GET", "/storage/v1/object/authenticated/listing-media/" + quote(job["source_path"], safe="/"), limit=3*1024*1024)

    def upload(self, path, content):
        return self.call("POST", "/storage/v1/object/listing-models/" + quote(path, safe="/"), content, "model/gltf-binary")

    def remove(self, path):
        self.call("DELETE", "/storage/v1/object/listing-models", json.dumps({"prefixes":[path]}).encode())


def run(args):
    if not args.import_glb and not os.environ.get("HF_TOKEN"):
        raise SystemExit("Configure HF_TOKEN locally first; no job was claimed.")
    backend = Backend()
    params = {"select":"*","order":"created_at.asc","limit":"1","consent":"eq.true"}
    if args.job:
        params["id"] = "eq." + str(UUID(args.job))
    params["status"] = "in.(queued,failed)" if args.import_glb else "eq.queued"
    rows = backend.rows("listing_3d_jobs", params)
    if not rows:
        print("No eligible job.")
        return
    job = rows[0]
    if not backend.update(job, job["status"], {"status":"running","started_at":now(),"completed_at":None,"error_code":None}):
        print("Job already claimed.")
        return
    path = f'{job["seller_id"]}/{job["listing_id"]}/{job["id"]}.glb'
    uploaded = False
    error = "source_unavailable"
    try:
        if not backend.source_is_current(job):
            raise ValueError("Source changed")
        with tempfile.TemporaryDirectory(prefix="thrift-3d-") as directory:
            root = Path(directory)
            output = root / "result.glb"
            if args.import_glb:
                source_model = Path(args.import_glb)
                error = "invalid_model"
                if source_model.stat().st_size > MAX_BYTES:
                    raise ValueError("Oversized input")
                output.write_bytes(source_model.read_bytes())
            else:
                source = root / ("source." + job["source_path"].rsplit(".",1)[-1])
                source.write_bytes(backend.download_source(job))
                error = "provider_unavailable"
                # Only pass the HF token and basic OS variables; never the DB secret.
                env = {k:v for k,v in os.environ.items() if k in ("HF_TOKEN","PATH","HOME","LANG","SSL_CERT_FILE","PYTHONPATH","VIRTUAL_ENV")}
                try:
                    subprocess.run([sys.executable,"-m","thrift_hub_ai_worker.pipelines.sf3d",str(source),str(output)],env=env,timeout=420,check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
                except subprocess.TimeoutExpired:
                    error = "worker_timeout"
                    raise
            error = "invalid_model"
            size, triangles = inspect_glb(output)
            error = "source_unavailable"
            if not backend.source_is_current(job):
                raise ValueError("Source changed")
            error = "storage_error"
            backend.upload(path, output.read_bytes())
            uploaded = True
            if not backend.update(job,"running",{"status":"ready","provider":args.provider,"model_path":path,"model_bytes":size,"triangles":triangles,"completed_at":now()}):
                raise ValueError("Lost job claim")
            uploaded = False
            print(f"Ready: {job['id']} ({size} bytes, {triangles} triangles); awaiting seller approval.")
    except Exception:
        if uploaded:
            try:
                backend.remove(path)
            except Exception:
                pass
        backend.update(job,"running",{"status":"failed","error_code":error,"completed_at":now()})
        print(f"Job {job['id']} failed: {error}", file=sys.stderr)
        raise SystemExit(1)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--job", help="Optional specific job UUID")
    parser.add_argument("--import-glb", help="Operator-reviewed actual provider export for the exact consented source")
    parser.add_argument("--provider", choices=["sf3d","instantmesh"], default="sf3d")
    parser.add_argument("--validate", help="Inspect a local GLB without contacting any service")
    args = parser.parse_args()
    if args.validate:
        print(inspect_glb(Path(args.validate)))
        return
    if args.import_glb and not args.job:
        parser.error("--import-glb requires --job")
    if args.provider != "sf3d" and not args.import_glb:
        parser.error("InstantMesh is manual import only")
    run(args)

if __name__ == "__main__":
    main()
