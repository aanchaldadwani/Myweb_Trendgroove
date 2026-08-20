import http.server
import socketserver
import json
import mysql.connector
import urllib.parse
import sys
import os

PORT = 5000

# Load initial product database or JSON
DB_FILE = os.path.join(os.path.dirname(__file__), "trendgroove.db")
MYSQL_CONFIG = {
    "host": "localhost",
    "user": "root",
    "password": "admin123",
    "database": "trendgroove"
}


REAL_PRODUCT_IMAGE_POOL = {
    "Skincare": [
        "https://images.unsplash.com/photo-1556229010-aa3f7ff66b24?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80"
    ],
    "K-Beauty": [
        "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1622618991746-fe6004db3a47?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1567721913486-6585f069b332?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1611080541599-8c6dbde6ed28?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1598452963314-b09f397a5c48?auto=format&fit=crop&w=900&q=80"
    ],
    "Makeup & Nails": [
        "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1631214524020-3c69b7fa5d76?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=900&q=80"
    ],
    "Hair Care": [
        "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1585751119414-ef2636f8aede?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1625125394905-b5b9ade07d09?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=900&q=80"
    ],
    "Fragrance": [
        "https://images.unsplash.com/photo-1541643600914-78b084683702?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1548781913-39f0e2ccd82e?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1563170351-be82bc888aa4?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1557250666-e0af4e33ed73?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1566232392379-afd9298e6a46?auto=format&fit=crop&w=900&q=80"
    ],
    "Personal Care": [
        "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1607962837359-5e7e89f86776?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1556229010-aa3f7ff66b24?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=900&q=80"
    ],
    "Men's Care": [
        "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1556229010-aa3f7ff66b24?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1585751119414-ef2636f8aede?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&q=80"
    ],
}

REAL_PRODUCT_IMAGE_ALIASES = {
    "cerave hydrating facial cleanser": "https://images.unsplash.com/photo-1556229010-aa3f7ff66b24?auto=format&fit=crop&w=900&q=80",
    "cerave moisturizing cream": "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80",
    "the ordinary niacinamide": "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=900&q=80",
    "the ordinary hyaluronic acid": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80",
    "cosrx advanced snail": "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=900&q=80",
    "anua heartleaf": "https://images.unsplash.com/photo-1622618991746-fe6004db3a47?auto=format&fit=crop&w=900&q=80",
    "anua gentle soothing perfumes toner": "https://images.unsplash.com/photo-1541643600914-78b084683702?auto=format&fit=crop&w=900&q=80",
    "beauty of joseon": "https://images.unsplash.com/photo-1567721913486-6585f069b332?auto=format&fit=crop&w=900&q=80",
    "l'oreal paris": "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80",
    "maybelline": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=80",
    "nivea": "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&q=80",
    "garnier": "https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=900&q=80",
    "laneige": "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=900&q=80",
    "lip sleeping mask": "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=900&q=80",
    "sunscreen": "https://images.unsplash.com/photo-1598452963314-b09f397a5c48?auto=format&fit=crop&w=900&q=80",
    "serum": "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=900&q=80",
    "perfume": "https://images.unsplash.com/photo-1541643600914-78b084683702?auto=format&fit=crop&w=900&q=80",
    "eau de parfum": "https://images.unsplash.com/photo-1541643600914-78b084683702?auto=format&fit=crop&w=900&q=80",
    "fragrance": "https://images.unsplash.com/photo-1541643600914-78b084683702?auto=format&fit=crop&w=900&q=80",
    "mist": "https://images.unsplash.com/photo-1563170351-be82bc888aa4?auto=format&fit=crop&w=900&q=80",
    "body spray": "https://images.unsplash.com/photo-1557250666-e0af4e33ed73?auto=format&fit=crop&w=900&q=80",
    "deodorant": "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=900&q=80",
    "beard": "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=900&q=80",
    "mens face wash": "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=900&q=80",
    "men's care": "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=900&q=80",
    "men's hydrating face & body lotion": "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=900&q=80",
    "cera ve men's hydrating face & body lotion": "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=900&q=80",
    "l'oreal men expert barber club beard oil": "https://images.unsplash.com/photo-1585751119414-ef2636f8aede?auto=format&fit=crop&w=900&q=80",
    "charcoal": "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=900&q=80",
    "grooming": "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=900&q=80",
    "shaving": "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=900&q=80",
}


def normalize_product_image_url(product):
    name = str(product.get("name", "")).lower()
    brand = str(product.get("brand", "")).lower()
    category = str(product.get("category", "Skincare"))
    search_text = f"{name} {brand} {category}".lower()

    for key, url in REAL_PRODUCT_IMAGE_ALIASES.items():
        if key in search_text:
            return url

    if "men" in category.lower() or any(token in name for token in ["beard", "shave", "charcoal", "face wash", "grooming", "moisturizer"]):
        pool = REAL_PRODUCT_IMAGE_POOL["Men's Care"]
        product_id = int(product.get("id", 1) or 1)
        return pool[(product_id - 1) % len(pool)]

    if "fragrance" in category.lower() or any(token in name for token in ["perfume", "parfum", "eau de parfum", "mist", "deodorant", "spray"]):
        pool = REAL_PRODUCT_IMAGE_POOL["Fragrance"]
        product_id = int(product.get("id", 1) or 1)
        return pool[(product_id - 1) % len(pool)]

    pool = REAL_PRODUCT_IMAGE_POOL.get(category, REAL_PRODUCT_IMAGE_POOL["Skincare"])
    product_id = int(product.get("id", 1) or 1)
    return pool[(product_id - 1) % len(pool)]


def normalize_product_images(products):
    for product in products:
        if isinstance(product, dict):
            product["image"] = normalize_product_image_url(product)
    return products

def get_products():
    conn = None

    try:
        conn = mysql.connector.connect(**MYSQL_CONFIG)
        cursor = conn.cursor(dictionary=True)

        cursor.execute("SELECT * FROM products ORDER BY id")
        products = cursor.fetchall()

        cursor.close()

        # Keep the image value from MySQL.  The offline cache script converts
        # external URLs into local /product-images/... paths.
        return products

    except mysql.connector.Error as err:
        print("MySQL error while loading products:", err)
        return []

    finally:
        if conn is not None and conn.is_connected():
            conn.close()

# Simulated in-memory database for orders and users
ORDERS = []
USERS = []

FAQS = [
    {
        "id": 1,
        "category": "Ordering",
        "question": "How do I place an order on TrendGroove?",
        "answer": "Simply select your favorite skincare, makeup, or haircare items, add them to your cart, click 'Checkout', enter your shipping details, and select your preferred payment method (Cash on Delivery or BaadMay 3-Installments)."
    },
    {
        "id": 2,
        "category": "Payments",
        "question": "What is BaadMay 3 Easy Installments?",
        "answer": "BaadMay allows you to split your total order into 3 equal monthly interest-free payments. You only pay 1/3 at checkout and the rest over the next 2 months."
    },
    {
        "id": 3,
        "category": "Shipping & Delivery",
        "question": "What are your delivery charges and delivery times?",
        "answer": "We offer Free Shipping across Pakistan on orders above Rs. 2,999! Standard shipping is Rs. 199. Standard delivery takes 2 to 4 business days."
    },
    {
        "id": 4,
        "category": "Authenticity",
        "question": "Are all products 100% original and authentic?",
        "answer": "Yes! TrendGroove guarantees 100% authentic products sourced directly from authorized brand distributors and official brand representatives."
    },
    {
        "id": 5,
        "category": "Returns & Refunds",
        "question": "What is TrendGroove's return policy?",
        "answer": "We offer a hassle-free 7-day return policy for unopened, unused, or damaged items received upon delivery."
    }
]

class TrendGrooveHandler(http.server.BaseHTTPRequestHandler):
    def _send_response(self, data, status=200):
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS, PUT, DELETE")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        self.end_headers()
        self.wfile.write(json.dumps(data, default=str).encode("utf-8"))
        




    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS, PUT, DELETE")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        self.end_headers()

    def do_GET(self):
        parsed_url = urllib.parse.urlparse(self.path)
        path = parsed_url.path
        query = urllib.parse.parse_qs(parsed_url.query)

        if path == "/api/products":
            all_products = get_products()
            
            # Category filter
            category = query.get("category", [None])[0]
            if category and category != "All":
                all_products = [p for p in all_products if p["category"].lower() == category.lower()]
            
            # Subcategory filter
            subcategory = query.get("subcategory", [None])[0]
            if subcategory:
                all_products = [p for p in all_products if p["subcategory"].lower() == subcategory.lower()]

            # Brand filter
            brand = query.get("brand", [None])[0]
            if brand and brand != "All":
                all_products = [p for p in all_products if p["brand"].lower() == brand.lower()]

            # Search query
            q = query.get("q", [None])[0]
            if q:
                q_lower = q.lower()
                all_products = [
                    p for p in all_products 
                    if q_lower in p["name"].lower() or q_lower in p["brand"].lower() or q_lower in p["category"].lower()
                ]

            # Bestsellers only
            bestseller = query.get("bestseller", [None])[0]
            if bestseller and bestseller.lower() == "true":
                all_products = [p for p in all_products if p.get("is_bestseller")]

            # Hot deals only
            hot_deal = query.get("hot_deal", [None])[0]
            if hot_deal and hot_deal.lower() == "true":
                all_products = [p for p in all_products if p.get("is_hot_deal")]

            # Price filter
            min_price = query.get("min_price", [None])[0]
            max_price = query.get("max_price", [None])[0]
            if min_price:
                all_products = [p for p in all_products if p["price"] >= int(min_price)]
            if max_price:
                all_products = [p for p in all_products if p["price"] <= int(max_price)]

            # Sorting
            sort_by = query.get("sort", [None])[0]
            if sort_by == "price_low":
                all_products.sort(key=lambda x: x["price"])
            elif sort_by == "price_high":
                all_products.sort(key=lambda x: x["price"], reverse=True)
            elif sort_by == "rating":
                all_products.sort(key=lambda x: x["rating"], reverse=True)

            limit = query.get("limit", [None])[0]
            if limit:
                all_products = all_products[:int(limit)]

            self._send_response({
                "status": "success",
                "total": len(all_products),
                "products": all_products
            })

        elif path.startswith("/api/products/"):
            pid = path.split("/")[-1]
            all_products = get_products()
            product = next((p for p in all_products if str(p["id"]) == pid), None)
            if product:
                # Get related products in same category
                related = [p for p in all_products if p["category"] == product["category"] and p["id"] != product["id"]][:4]
                self._send_response({
                    "status": "success",
                    "product": product,
                    "related": related
                })
            else:
                self._send_response({"status": "error", "message": "Product not found"}, 404)

        elif path == "/api/categories":
            all_products = get_products()
            cats = {}
            for p in all_products:
                c = p["category"]
                sc = p["subcategory"]
                if c not in cats:
                    cats[c] = set()
                cats[c].add(sc)
            
            result = [{"category": k, "subcategories": list(v)} for k, v in cats.items()]
            self._send_response({"status": "success", "categories": result})

        elif path == "/api/brands":
            all_products = get_products()
            brands_count = {}
            for p in all_products:
                b = p["brand"]
                brands_count[b] = brands_count.get(b, 0) + 1
            result = [{"brand": k, "count": v} for k, v in brands_count.items()]
            self._send_response({"status": "success", "brands": result})

        elif path == "/api/faqs":
            self._send_response({"status": "success", "faqs": FAQS})

        elif path.startswith("/api/orders/"):
            order_id = path.split("/")[-1]
            order = next((o for o in ORDERS if o.get("order_id") == order_id), None)
            if order:
                self._send_response({"status": "success", "order": order})
            else:
                # Return simulated tracking info for demo
                self._send_response({
                    "status": "success",
                    "order": {
                        "order_id": order_id,
                        "status": "In Transit - Dispatched via TCS Express",
                        "estimated_delivery": "2 Business Days",
                        "created_at": "Today",
                        "customer": "Valued Customer",
                        "total_amount": 4299,
                        "payment_method": "Cash on Delivery"
                    }
                })
        else:
            self._send_response({"status": "error", "message": "Route not found"}, 404)
    def do_POST(self):
        content_length = int(self.headers.get("Content-Length", 0))
        body = self.rfile.read(content_length) if content_length > 0 else b"{}"

        try:
            data = json.loads(body.decode("utf-8"))
        except Exception:
            data = {}

        parsed_url = urllib.parse.urlparse(self.path)
        path = parsed_url.path

        if path == "/api/orders":
            import random

            order_id = f"TG-{random.randint(100000, 999999)}"
            user_id = data.get("user_id")
            items = data.get("items", [])
            shipping_info = data.get("shipping_info", {})
            payment_method = data.get("payment_method", "Cash on Delivery")
            total = data.get("total", 0)

            conn = None

            try:
                conn = mysql.connector.connect(**MYSQL_CONFIG)
                cursor = conn.cursor()

                cursor.execute(
                    """
                    INSERT INTO orders
                    (order_id, user_id, items, shipping_info,
                     payment_method, total, status)
                    VALUES (%s, %s, %s, %s, %s, %s, %s)
                    """,
                    (
                        order_id,
                        user_id,
                        json.dumps(items),
                        json.dumps(shipping_info),
                        payment_method,
                        total,
                        "Processing"
                    )
                )

                conn.commit()

                order = {
                    "order_id": order_id,
                    "user_id": user_id,
                    "items": items,
                    "shipping_info": shipping_info,
                    "payment_method": payment_method,
                    "total": total,
                    "status": "Processing",
                    "date": "Just Now"
                }

                self._send_response({
                    "status": "success",
                    "message": "Order placed successfully!",
                    "order_id": order_id,
                    "order": order
                })

            except mysql.connector.Error as err:
                self._send_response({
                    "status": "error",
                    "message": "Database error: " + str(err)
                }, 500)

            finally:
                if conn is not None and conn.is_connected():
                    conn.close()

        elif path == "/api/auth/register":
            name = data.get("name")
            email = data.get("email")
            password = data.get("password")

            if not name or not email or not password:
                self._send_response({
                    "status": "error",
                    "message": "Name, email, and password are required."
                }, 400)
                return

            conn = None

            try:
                conn = mysql.connector.connect(**MYSQL_CONFIG)
                cursor = conn.cursor(dictionary=True)

                cursor.execute(
                    "SELECT id FROM users WHERE email = %s",
                    (email,)
                )

                if cursor.fetchone():
                    self._send_response({
                        "status": "error",
                        "message": "An account with this email already exists."
                    }, 409)
                    return

                cursor.execute(
                    """
                    INSERT INTO users (name, email, password)
                    VALUES (%s, %s, %s)
                    """,
                    (name, email, password)
                )

                conn.commit()

                user_id = cursor.lastrowid

                user = {
                    "id": user_id,
                    "name": name,
                    "email": email,
                    "token": "user_" + str(user_id)
                }

                self._send_response({
                    "status": "success",
                    "message": "Account created successfully!",
                    "user": user
                })

            except mysql.connector.Error as err:
                self._send_response({
                    "status": "error",
                    "message": "Database error: " + str(err)
                }, 500)

            finally:
                if conn is not None and conn.is_connected():
                    conn.close()

        elif path == "/api/auth/login":
            email = data.get("email")
            password = data.get("password")

            if not email or not password:
                self._send_response({
                    "status": "error",
                    "message": "Email and password are required."
                }, 400)
                return

            conn = None

            try:
                conn = mysql.connector.connect(**MYSQL_CONFIG)
                cursor = conn.cursor(dictionary=True)

                cursor.execute(
                    """
                    SELECT id, name, email, password
                    FROM users
                    WHERE email = %s
                    """,
                    (email,)
                )

                user = cursor.fetchone()

                if not user or user["password"] != password:
                    self._send_response({
                        "status": "error",
                        "message": "Invalid email or password."
                    }, 401)
                    return

                response_user = {
                    "id": user["id"],
                    "name": user["name"],
                    "email": user["email"],
                    "token": "user_" + str(user["id"])
                }

                self._send_response({
                    "status": "success",
                    "message": "Welcome back to TrendGroove!",
                    "user": response_user
                })

            except mysql.connector.Error as err:
                self._send_response({
                    "status": "error",
                    "message": "Database error: " + str(err)
                }, 500)

            finally:
                if conn is not None and conn.is_connected():
                    conn.close()

        else:
            self._send_response({
                "status": "error",
                "message": "Invalid POST endpoint"
            }, 400)


def run_server():
    server_address = ('', PORT)
    socketserver.TCPServer.allow_reuse_address = True
    httpd = socketserver.TCPServer(server_address, TrendGrooveHandler)
    print(f"TrendGroove Python Backend running on http://localhost:{PORT}")
    httpd.serve_forever()


if __name__ == "__main__":
    run_server()

try:
    test_db = mysql.connector.connect(**MYSQL_CONFIG)
    print("MySQL connection successful!")
    test_db.close()
except mysql.connector.Error as err:
    print("MySQL connection failed:", err)