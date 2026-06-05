from fastapi import FastAPI
import sqlite3

app = FastAPI()

@app.get("/")
def home():
    return {"message": "Restaurant API"}

@app.get("/orders")
def get_orders():

    conn = sqlite3.connect("restaurant.db")
    cursor = conn.cursor()

    cursor.execute("""
        SELECT
            o.order_id,
            o.order_date,
            m.item_name,
            o.qty,
            o.price,
            o.total,
            p.payment_type,
            p.total_paid,
            p.payment_status
        FROM order_history o
        LEFT JOIN menu m
            ON o.item_id = m.item_id
        LEFT JOIN payments p
            ON o.order_id = p.order_id
    """)

    rows = cursor.fetchall()

    data = []

    for row in rows:
        data.append({
            "order_id": row[0],
            "order_date": row[1],
            "item_name": row[2],
            "quantity": row[3],
            "price": row[4],
            "order_total": row[5],
            "payment_type": row[6],
            "total_paid": row[7],
            "payment_status": row[8]
        })

    conn.close()
    return {"data": data}