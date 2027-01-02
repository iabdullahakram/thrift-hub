"""Run one local worker job with credentials supplied interactively, never in shell history."""
import getpass
import os
import subprocess
import sys


def main() -> int:
    if not sys.stdin.isatty():
        print("Run this in your own interactive terminal; credential input is hidden.", file=sys.stderr)
        return 2
    env = os.environ.copy()
    env["SUPABASE_URL"] = "https://hcggdzazijxqklhbwafh.supabase.co"
    for name, prompt, prefix in (
        ("SUPABASE_WORKER_SECRET", "Supabase replacement worker secret: ", "sb_secret_"),
        ("HF_TOKEN", "Hugging Face replacement read token: ", "hf_"),
    ):
        value = getpass.getpass(prompt).strip()
        if not value.startswith(prefix) or len(value) <= len(prefix) + 8:
            print(f"{name} is missing or has an unexpected format.", file=sys.stderr)
            return 2
        env[name] = value
    print("Credentials supplied for this process only. Starting one job.")
    return subprocess.run([sys.executable, "-m", "thrift_hub_ai_worker.worker"], env=env, check=False).returncode


if __name__ == "__main__":
    raise SystemExit(main())
