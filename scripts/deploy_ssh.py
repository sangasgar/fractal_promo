#!/usr/bin/env python3
"""
One-off deploy: upload dist/ to a remote server and configure nginx for static hosting.
Requires: pip install paramiko

Usage (PowerShell):
  $env:DEPLOY_SSH_PASSWORD = 'your-password'
  python scripts/deploy_ssh.py

Env:
  DEPLOY_SSH_HOST (default 91.105.197.50)
  DEPLOY_SSH_USER (default root)
  DEPLOY_SSH_KEY — path to private key (preferred; server may allow only publickey)
  DEPLOY_SSH_PASSWORD — only if sshd permits password auth
"""

from __future__ import annotations

import os
import sys
from pathlib import Path

import paramiko

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"

NGINX_SITE = """server {
    listen 80 default_server;
    listen [::]:80 default_server;
    root /var/www/fractlab;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
"""


def _mkdir_p(sftp: paramiko.SFTPClient, remote: str) -> None:
    if remote in ("", "/"):
        return
    parts = remote.replace("\\", "/").strip("/").split("/")
    path = ""
    for p in parts:
        path += "/" + p
        try:
            sftp.stat(path)
        except OSError:
            try:
                sftp.mkdir(path)
            except OSError:
                pass


def upload_tree(sftp: paramiko.SFTPClient, local: Path, remote_prefix: str) -> None:
    for item in sorted(local.iterdir(), key=lambda p: p.name):
        remote = f"{remote_prefix}/{item.name}".replace("//", "/")
        if item.is_dir():
            _mkdir_p(sftp, remote)
            upload_tree(sftp, item, remote)
        else:
            _mkdir_p(sftp, str(Path(remote).parent))
            sftp.put(str(item), remote)
            print(f"  put {item.relative_to(DIST)} -> {remote}")


def run(ssh: paramiko.SSHClient, cmd: str) -> None:
    print(f"$ {cmd}")
    stdin, stdout, stderr = ssh.exec_command(cmd, get_pty=True)
    out = stdout.read().decode(errors="replace")
    err = stderr.read().decode(errors="replace")
    code = stdout.channel.recv_exit_status()
    if out:
        _safe_emit(out.rstrip())
    if err:
        _safe_emit(err.rstrip(), stream=sys.stderr)
    if code != 0:
        raise SystemExit(f"Command failed with exit {code}: {cmd}")


def _safe_emit(text: str, stream=None) -> None:
    """Avoid UnicodeEncodeError on Windows consoles (e.g. cp1251)."""
    if stream is None:
        stream = sys.stdout
    if not text:
        return
    try:
        print(text, file=stream)
    except UnicodeEncodeError:
        enc = getattr(stream, "encoding", None) or "ascii"
        stream.buffer.write((text + "\n").encode(enc, "replace"))


def _load_private_key(path: Path) -> paramiko.PKey:
    for cls in (
        paramiko.Ed25519Key,
        paramiko.RSAKey,
        paramiko.ECDSAKey,
    ):
        try:
            return cls.from_private_key_file(str(path))
        except (paramiko.SSHException, OSError, ValueError):
            continue
    raise SystemExit(f"Could not load private key: {path}")


def main() -> None:
    if hasattr(sys.stdout, "reconfigure"):
        try:
            sys.stdout.reconfigure(encoding="utf-8", errors="replace")
            sys.stderr.reconfigure(encoding="utf-8", errors="replace")
        except Exception:
            pass

    host = os.environ.get("DEPLOY_SSH_HOST", "91.105.197.50")
    user = os.environ.get("DEPLOY_SSH_USER", "root")
    password = os.environ.get("DEPLOY_SSH_PASSWORD")
    key_path = os.environ.get("DEPLOY_SSH_KEY")
    if not DIST.is_dir() or not (DIST / "index.html").is_file():
        print("Run npm run build first (missing dist/index.html)", file=sys.stderr)
        raise SystemExit(1)

    pkey = None
    if key_path:
        path = Path(key_path)
        if not path.is_file():
            print(f"DEPLOY_SSH_KEY not found: {path}", file=sys.stderr)
            raise SystemExit(1)
        pkey = _load_private_key(path)
        print(f"Using private key {path}")
    elif password:
        pass
    else:
        print("Set DEPLOY_SSH_KEY (preferred) or DEPLOY_SSH_PASSWORD", file=sys.stderr)
        raise SystemExit(1)

    client = paramiko.SSHClient()
    client.set_missing_host_key_policy(paramiko.AutoAddPolicy())
    print(f"Connecting {user}@{host} …")
    connect_kwargs: dict = {
        "hostname": host,
        "username": user,
        "timeout": 45,
        "allow_agent": False,
        "look_for_keys": False,
    }
    if pkey:
        connect_kwargs["pkey"] = pkey
    else:
        connect_kwargs["password"] = password

    client.connect(**connect_kwargs)

    try:
        print("Ensure nginx …")
        run(
            client,
            "export DEBIAN_FRONTEND=noninteractive; "
            "if ! command -v nginx >/dev/null 2>&1; then "
            "apt-get update -qq && apt-get install -y -qq nginx; fi",
        )

        run(client, "mkdir -p /var/www/fractlab")

        print("Uploading dist/ …")
        sftp = client.open_sftp()
        try:
            upload_tree(sftp, DIST, "/var/www/fractlab")
        finally:
            sftp.close()

        print("Writing nginx site …")
        sftp = client.open_sftp()
        try:
            with sftp.file("/etc/nginx/sites-available/fractlab", "w") as f:
                f.write(NGINX_SITE)
        finally:
            sftp.close()

        run(
            client,
            "ln -sf /etc/nginx/sites-available/fractlab /etc/nginx/sites-enabled/fractlab "
            "&& rm -f /etc/nginx/sites-enabled/default",
        )
        run(client, "nginx -t && systemctl enable nginx --now && systemctl reload nginx")
        run(
            client,
            "command -v ufw >/dev/null 2>&1 && ufw allow 80/tcp comment 'http fractlab' || true",
        )

        print("Done. HTTP site should be available at http://%s/" % host)
    finally:
        client.close()


if __name__ == "__main__":
    main()
