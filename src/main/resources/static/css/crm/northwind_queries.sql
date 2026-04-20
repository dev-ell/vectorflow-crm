-- Active: 1704960809960@@127.0.0.1@3306@vector_clm_conf
SELECT * from customers;
SELECT count(*) from products WHERE  list_price < (SELECT AVG(list_price)FROM products);

SELECT count(orders.id) as order_id, customers.id as cust_id FROM customers
INNER JOIN orders ON orders.customer_id=customers.id GROUP BY customers.id;

SELECT customers.id, COUNT(orders.id) AS order_count
FROM customers 
INNER JOIN orders ON customers.id = orders.customer_id 
GROUP BY customers.id;

