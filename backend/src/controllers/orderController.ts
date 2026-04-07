import { Request, Response } from "express";
import { db } from "../config/db";

// ✅ PLACE ORDER
export const placeOrder = async (req: Request, res: Response) => {
  try {
    const { cart } = req.body;

    let total = 0;

    cart.forEach((item: any) => {
      total += item.price * item.quantity;
    });

    const [orderResult]: any = await db.query(
      "INSERT INTO orders (user_id, total) VALUES (1, ?)",
      [total]
    );

    const orderId = orderResult.insertId;

    for (const item of cart) {
      await db.query(
        "INSERT INTO order_items (order_id, product_id, quantity) VALUES (?, ?, ?)",
        [orderId, item.id, item.quantity]
      );
    }

    // clear cart
    await db.query("DELETE FROM cart WHERE user_id = 1");

    res.json({ success: true, message: "Order placed" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false });
  }
};

// ✅ GET ORDERS
export const getOrders = async (req: Request, res: Response) => {
  try {
    const [orders]: any = await db.query(`
      SELECT 
        o.id,
        o.total,
        o.status,
        (
          SELECT oi.product_id 
          FROM order_items oi 
          WHERE oi.order_id = o.id 
          LIMIT 1
        ) as product_id
      FROM orders o
      WHERE o.user_id = 1
      ORDER BY o.id DESC
    `);

    res.json({ success: true, orders });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false });
  }
};

// ✅ GET ORDER DETAILS
export const getOrderDetails = async (req: Request, res: Response) => {
  const { id } = req.params;

  const [items]: any = await db.query(`
    SELECT products.name, products.image, order_items.quantity
    FROM order_items
    JOIN products ON order_items.product_id = products.id
    WHERE order_items.order_id = ?
  `, [id]);

  res.json({ success: true, items });
};

// ✅ CANCEL ORDER
export const cancelOrder = async (req: Request, res: Response) => {
  const { id } = req.params;

  await db.query(
    "UPDATE orders SET status = 'Cancelled' WHERE id = ?",
    [id]
  );

  res.json({ success: true });
};