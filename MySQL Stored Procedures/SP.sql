-- Stored Procedures for ShopDB
-- Retrieving the Total Number of Items
-- Updating an Item's Price Using IN Parameters
-- Retrieving an Item's Stock Using an OUT Parameter
-- Updating Stock and Retrieving the New Stock Level
-- Calculating Total Sales by Category Using Aggregate Functions

DELIMITER //
CREATE PROCEDURE GetTotalItems()
BEGIN
    SELECT COUNT(*) AS TotalItems FROM items;
END //
DELIMITER ;

DELIMITER //
CREATE PROCEDURE UpdateItemPrice(IN itemId INT, IN newPrice DECIMAL(10,2))
BEGIN
    UPDATE items
    SET price = newPrice
    WHERE id = itemId;
END //
DELIMITER ;

DELIMITER //
CREATE PROCEDURE GetItemStock(IN itemId INT, OUT totalStock INT)
BEGIN
    SELECT stock INTO totalStock
    FROM items
    WHERE id = itemId;
END //
DELIMITER ;

DELIMITER //
CREATE PROCEDURE UpdateStockAndGetNewStock(IN itemId INT, IN quantitySold INT, OUT updatedStock INT)
BEGIN
    UPDATE items
    SET stock = stock - quantitySold
    WHERE id = itemId;
    
    SELECT stock INTO updatedStock
    FROM items
    WHERE id = itemId;
END //
DELIMITER ;

DELIMITER //
CREATE PROCEDURE GetTotalSalesByCategory(IN categoryName ENUM('Fruit', 'Vegetable', 'Dairy', 'Bakery'), OUT totalSales DECIMAL(10,2))
BEGIN
    SELECT SUM(total_price) INTO totalSales
    FROM orders o
    JOIN items i ON o.item_id = i.id
    WHERE i.category = categoryName;
END //
DELIMITER ;
