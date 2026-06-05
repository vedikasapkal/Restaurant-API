import sqlite3

conn = sqlite3.connect("restaurant.db")
cursor = conn.cursor()

cursor.execute("""
INSERT INTO payments
(id,payment_date,payment_id,order_id,amount_due,tips,discount,total_paid,payment_type,payment_status)
VALUES
(1,'2025-01-01',1001,10,6.00,1.00,0.00,7.00,'Card','Completed'),
(2,'2025-01-02',1002,11,6.50,0.50,0.00,7.00,'Cash','Completed'),
(3,'2025-01-03',1003,12,3.00,0.00,0.00,3.00,'Card','Completed')
""")

conn.commit()
conn.close()

print("Payments Inserted Successfully")