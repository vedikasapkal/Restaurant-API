import sqlite3

conn = sqlite3.connect("restaurant.db")
cursor = conn.cursor()

cursor.execute("""
INSERT INTO order_history
(id,order_date,order_id,item_id,size,price,qty,order_status,total)
VALUES
(1,'2025-01-01',10,1,'Small',1.50,2,'Completed',3.00),
(2,'2025-01-01',10,2,NULL,3.00,1,'Completed',3.00),
(3,'2025-01-02',11,3,NULL,2.50,2,'Completed',5.00),
(4,'2025-01-02',11,4,NULL,1.50,1,'Completed',1.50),
(5,'2025-01-03',12,5,NULL,1.00,3,'Completed',3.00)
""")

conn.commit()
conn.close()

print("Orders Inserted Successfully")