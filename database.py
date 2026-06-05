import sqlite3

conn = sqlite3.connect("restaurant.db")
cursor = conn.cursor()

cursor.execute("""
CREATE TABLE menu(
    item_id INTEGER PRIMARY KEY,
    item_name TEXT,
    cat_id INTEGER,
    menu_id INTEGER,
    size TEXT,
    price TEXT
)
""")

cursor.execute("""
CREATE TABLE order_history(
    id INTEGER PRIMARY KEY,
    order_date TEXT,
    order_id INTEGER,
    item_id INTEGER,
    size TEXT,
    price REAL,
    qty INTEGER,
    order_status TEXT,
    total REAL
)
""")

cursor.execute("""
CREATE TABLE payments(
    id INTEGER PRIMARY KEY,
    payment_date TEXT,
    payment_id INTEGER,
    order_id INTEGER,
    amount_due REAL,
    tips REAL,
    discount REAL,
    total_paid REAL,
    payment_type TEXT,
    payment_status TEXT
)
""")

conn.commit()
conn.close()

print("Assessment Tables Created")