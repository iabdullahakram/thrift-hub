"""Run one local worker job with credentials supplied interactively, never in shell history."""
import argparse
import getpass
import os
import subprocess
import sys


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Verify credentials without claiming a job")
    args = parser.parse_args()
    if not sys.stdin.isatty():
        print("Run this in your own interactive terminal; credential input is hidden.", file=sys.stderr)
        return 2
    env = os.environ.copy()
    env["SUPABASE_URL"] = "https://hcggdzazijxqklhbwafh.supabase.co"
    for name, prompt, prefix in (
        ("SUPABASE_WORKER_SECRET", "Supabase worker secret: ", "sb_secret_"),
        ("HF_TOKEN", "Hugging Face read token: ", "hf_"),
    ):
        value = getpass.getpass(prompt).strip()
        if not value.startswith(prefix) or len(value) <= len(prefix) + 8:
            print(f"{name} is missing or has an unexpected format.", file=sys.stderr)
            return 2
        env[name] = value
    print("Credentials supplied for this process only. " + ("Checking credentials." if args.check else "Starting one job."), flush=True)
    command = [sys.executable, "-m", "thrift_hub_ai_worker.worker"]
    if args.check:
        command.append("--check")
    return subprocess.run(command, env=env, check=False).returncode


if __name__ == "__main__":
    raise SystemExit(main())
