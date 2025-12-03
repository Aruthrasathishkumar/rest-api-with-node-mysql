-- Creating the ShopDB Database
-- Modifying the items Table in ShopDB
-- Foreign Key Constraints
-- Populating the ShopDB Database
-- Updating and Querying the ShopDB Database

SHOW DATABASES;

CREATE DATABASE IF NOT EXISTS ShopDB;
USE ShopDB;
CREATE TABLE items (
       id INT AUTO_INCREMENT PRIMARY KEY,
       name VARCHAR(255) NOT NULL,
       price DECIMAL(10,2) NOT NULL,
       stock INT NOT NULL DEFAULT 0
   );
CREATE TABLE orders (
       id INT AUTO_INCREMENT PRIMARY KEY,
       item_id INT NOT NULL,
       quantity INT NOT NULL,
       total_price DECIMAL(10,2) NOT NULL,
       order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
       CONSTRAINT FOREIGN KEY (item_id) REFERENCES items(id) ON UPDATE CASCADE ON DELETE CASCADE);


ALTER TABLE items
ADD COLUMN category ENUM('Fruit', 'Vegetable', 'Dairy', 'Bakery');

INSERT INTO items (name, price, stock, category) VALUES ('Apple', 0.99, 50, 'Fruit');

INSERT INTO items (name, price, stock, category) VALUES ('Banana', 0.59, 40, 'Fruit');

SELECT * FROM items;

INSERT INTO orders (item_id, quantity, total_price, order_date) VALUES (2, 3, 1.77, '2025-02-21 12:00:00');

-- this command will result in an error
INSERT INTO orders (item_id, quantity, total_price, order_date) VALUES (4, 2, 3.98, '2025-02-21 14:30:00');

INSERT INTO items (name, price, stock, category) VALUES ('Milk', 2.49, 20, 'Dairy');

INSERT INTO items (name, price, stock, category) VALUES ('Bread', 1.99, 30, 'Bakery');

SELECT * FROM items WHERE id = 1;


UPDATE items SET price = 4.99 WHERE id = 1;
SELECT name FROM items WHERE category = 'Dairy';
SELECT orders.id AS order_id, items.name, orders.quantity, (orders.quantity * items.price) AS total_cost 
FROM orders 
JOIN items ON orders.item_id = items.id;

