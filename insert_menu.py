import sqlite3

conn = sqlite3.connect("restaurant.db")
cursor = conn.cursor()

cursor.execute("""
INSERT OR REPLACE INTO menu
(item_id,item_name,cat_id,menu_id,size,price)
VALUES
(1,'Item1',1,1,'Small,Large','1.50,2.50'),
(2,'Item2',1,1,NULL,'3.00'),
(3,'Item3',2,2,NULL,'2.50'),
(4,'Item4',2,2,NULL,'1.50'),
(5,'Item5',2,1,NULL,'1.00')
""")

conn.commit()
conn.close()

print("Menu Inserted Successfully")