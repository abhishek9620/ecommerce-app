import { Request, Response } from "express";
import { db } from "../config/db";

// ✅ ADD TO CART
export const addToCart = async (req: Request, res: Response) => {
  try {
    const { product_id } = req.body;

    // check if already exists
    const [existing]: any = await db.query(
      "SELECT * FROM cart WHERE product_id = ? AND user_id = 1",
      [product_id]
    );

    if (existing.length > 0) {
      await db.query(
        "UPDATE cart SET quantity = quantity + 1 WHERE product_id = ? AND user_id = 1",
        [product_id]
      );
    } else {
      await db.query(
        "INSERT INTO cart (product_id, user_id) VALUES (?, 1)",
        [product_id]
      );
    }

    res.json({ success: true, message: "Added to cart" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false });
  }
};

// ✅ GET CART
export const getCart = async (req: Request, res: Response) => {
  try {
    const [rows]: any = await db.query(`
      SELECT cart.id, products.name, products.price, products.image, cart.quantity
      FROM cart
      JOIN products ON cart.product_id = products.id
      WHERE cart.user_id = 1
    `);

    res.json({ success: true, cart: rows });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false });
  }
};

// ✅ REMOVE ITEM
export const removeFromCart = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await db.query("DELETE FROM cart WHERE id = ?", [id]);

    res.json({ success: true });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false });
  }
};

// ✅ INCREASE QUANTITY
export const increaseQty = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await db.query(
      "UPDATE cart SET quantity = quantity + 1 WHERE id = ?",
      [id]
    );

    res.json({ success: true });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false });
  }
};

// ✅ DECREASE QUANTITY
export const decreaseQty = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    console.log("DECREASE ID:", id);

    const [rows]: any = await db.query(
      "SELECT quantity FROM cart WHERE id = ?",
      [id]
    );

    // ✅ IMPORTANT FIX
    if (!rows || rows.length === 0) {
      console.log("❌ No cart item found for id:", id);
      return res.json({ success: false });
    }

    const quantity = rows[0].quantity;

    if (quantity > 1) {
      await db.query(
        "UPDATE cart SET quantity = quantity - 1 WHERE id = ?",
        [id]
      );
    } else {
      await db.query("DELETE FROM cart WHERE id = ?", [id]);
    }

    res.json({ success: true });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false });
  }
};