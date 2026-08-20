#!/usr/bin/env python3
"""Cache TrendGroove image URLs locally for offline use.

Reads product image URLs from the local MySQL database, downloads them into
frontend/public/product-images, and replaces the database image values with
local /product-images/... paths. Also caches image URLs found in frontend/src.

Run once while internet is available, then the storefront can use local images.
"""
from __future__ import annotations

import base64
import hashlib
import mimetypes
import os
import re
import sys
import urllib.parse
import urllib.request
from pathlib import Path

try:
    import mysql.connector
except ImportError:
    print("Missing mysql-connector-python. Install with: pip install mysql-connector-python")
    sys.exit(1)

ROOT = Path(__file__).resolve().parent
FRONTEND = ROOT / "frontend"
PUBLIC = FRONTEND / "public"
PRODUCT_DIR = PUBLIC / "product-images"
OFFLINE_DIR = PUBLIC / "offline-images"
PRODUCT_DIR.mkdir(parents=True, exist_ok=True)
OFFLINE_DIR.mkdir(parents=True, exist_ok=True)

MYSQL_CONFIG = {
    "host": "localhost",
    "user": "root",
    "password": "admin123",
    "database": "trendgroove",
}

URL_RE = re.compile(r"https?://[^\"'\s)<>]+")
IMAGE_HINTS = (
    "images.unsplash.com",
    "encrypted-tbn0.gstatic.com",
    "cdn.brandfetch.io",
    "/cdn/shop/",
    ".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif", ".svg", ".tiff"
)


def ext_from_content_type(content_type: str | None) -> str:
    if content_type:
        ctype = content_type.split(';', 1)[0].strip().lower()
        ext = mimetypes.guess_extension(ctype)
        if ext:
            return ".jpg" if ext == ".jpe" else ext
    return ".jpg"


def safe_filename(url: str, content_type: str | None = None) -> str:
    parsed = urllib.parse.urlparse(url)
    name = Path(parsed.path).name
    ext = Path(name).suffix.lower()
    if ext not in {".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg", ".avif", ".tif", ".tiff"}:
        ext = ext_from_content_type(content_type)
    digest = hashlib.sha256(url.encode("utf-8")).hexdigest()[:20]
    return f"{digest}{ext}"


def download_url(url: str, output_dir: Path) -> Path:
    if not url or not url.startswith(("http://", "https://")):
        raise ValueError("Not an HTTP URL")
    req = urllib.request.Request(
        url,
        headers={"User-Agent": "Mozilla/5.0 TrendGroove-Offline-Image-Cache/1.0"},
    )
    with urllib.request.urlopen(req, timeout=30) as response:
        data = response.read()
        content_type = response.headers.get("Content-Type")
    filename = safe_filename(url, content_type)
    path = output_dir / filename
    if not path.exists() or path.stat().st_size == 0:
        path.write_bytes(data)
    return path


def save_data_image(data_url: str, output_dir: Path) -> Path:
    header, payload = data_url.split(',', 1)
    mime = header.split(';', 1)[0].split(':', 1)[1]
    ext = mimetypes.guess_extension(mime) or '.svg'
    digest = hashlib.sha256(data_url.encode('utf-8')).hexdigest()[:20]
    path = output_dir / f"{digest}{ext}"
    if not path.exists():
        if ';base64' in header:
            path.write_bytes(base64.b64decode(payload))
        else:
            path.write_text(urllib.parse.unquote(payload), encoding='utf-8')
    return path


def cache_product_images() -> tuple[int, int]:
    conn = mysql.connector.connect(**MYSQL_CONFIG)
    cur = conn.cursor(dictionary=True)
    cur.execute("SELECT id, image FROM products WHERE image IS NOT NULL AND TRIM(image) <> '' ORDER BY id")
    rows = cur.fetchall()
    cached = 0
    failed = 0
    for row in rows:
        url = str(row["image"]).strip()
        try:
            if url.startswith("data:image/"):
                path = save_data_image(url, PRODUCT_DIR)
            elif url.startswith(("http://", "https://")):
                path = download_url(url, PRODUCT_DIR)
            elif url.startswith("/product-images/"):
                continue
            else:
                continue
            local_url = f"/product-images/{path.name}"
            cur.execute("UPDATE products SET image = %s WHERE id = %s", (local_url, row["id"]))
            cached += 1
            print(f"[OK] product {row['id']}: {local_url}")
        except Exception as exc:
            failed += 1
            print(f"[FAIL] product {row['id']}: {exc}")
    conn.commit()
    cur.close()
    conn.close()
    return cached, failed


def cache_source_images() -> tuple[int, int]:
    files = list((FRONTEND / "src").rglob("*.js")) + list((FRONTEND / "src").rglob("*.jsx")) + list((FRONTEND / "src").rglob("*.css"))
    replacements = 0
    failures = 0
    for file in files:
        text = file.read_text(encoding="utf-8", errors="ignore")
        urls = []
        seen = set()
        for url in URL_RE.findall(text):
            clean = url.rstrip(',.;')
            if clean in seen:
                continue
            seen.add(clean)
            if not any(hint in clean.lower() for hint in IMAGE_HINTS):
                continue
            urls.append(clean)
        if not urls:
            continue
        new_text = text
        for url in urls:
            try:
                path = download_url(url, OFFLINE_DIR)
                local = f"/offline-images/{path.name}"
                new_text = new_text.replace(url, local)
                replacements += 1
                print(f"[OK] source {file.relative_to(ROOT)}: {local}")
            except Exception as exc:
                failures += 1
                print(f"[FAIL] source {file.relative_to(ROOT)}: {exc}")
        if new_text != text:
            file.write_text(new_text, encoding="utf-8")
    return replacements, failures


def main() -> int:
    print("TrendGroove offline image cache")
    print("1) Caching MySQL product images...")
    p_ok, p_fail = cache_product_images()
    print(f"Products cached: {p_ok}, failed: {p_fail}")
    print("2) Caching hard-coded source images...")
    s_ok, s_fail = cache_source_images()
    print(f"Source images cached: {s_ok}, failed: {s_fail}")
    print("\nDone. Restart the backend/frontend after caching.")
    return 0 if p_fail == 0 and s_fail == 0 else 2


if __name__ == "__main__":
    raise SystemExit(main())
