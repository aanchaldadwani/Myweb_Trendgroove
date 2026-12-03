"""Copy your products from MySQL into the website's offline product list.

Run this after you add or change products, then rebuild and push the site:
    python backend/export_products.py
It only READS the database. It writes frontend/src/data/dbProducts.json, which the
online version (GitHub Pages) uses because it cannot reach your local MySQL.
"""
import json
from decimal import Decimal
from pathlib import Path

import mysql.connector

from app import MYSQL_CONFIG

OUT = Path(__file__).resolve().parent.parent / "frontend" / "src" / "data" / "dbProducts.json"
BOOL = ("is_bestseller", "is_hot_deal", "is_new", "in_stock")


def clean(row):
    p = {}
    for k, v in row.items():
        if isinstance(v, Decimal):
            v = int(v) if v == v.to_integral_value() else float(v)
        if k in BOOL:
            v = bool(v)
        if k == "image" and isinstance(v, str) and v.startswith("/product-images/"):
            v = "." + v  # relative path so it works in a GitHub Pages sub-folder
        p[k] = v
    return p


conn = mysql.connector.connect(**MYSQL_CONFIG)
cur = conn.cursor(dictionary=True)
cur.execute("SELECT * FROM products ORDER BY id")
products = [clean(r) for r in cur.fetchall()]
conn.close()
OUT.write_text(json.dumps(products, ensure_ascii=False, indent=0, default=str), encoding="utf-8")
print(f"Saved {len(products)} products to {OUT}")
