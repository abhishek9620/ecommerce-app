import { Request, Response } from "express";
import { db } from "../config/db";

// ✅ GET ALL PRODUCTS
export const getProducts = async (req: Request, res: Response) => {
  try {
    const [rows]: any = await db.query("SELECT * FROM products");

    res.json({
      success: true,
      products: rows,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false });
  }
};

// ✅ GET SINGLE PRODUCT
export const getSingleProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const [rows]: any = await db.query(
      "SELECT * FROM products WHERE id = ?",
      [id]
    );

    res.json({
      success: true,
      product: rows[0],
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false });
  }
};