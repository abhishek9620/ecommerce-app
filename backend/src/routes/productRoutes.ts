import express from "express";
import { getProducts, getSingleProduct } from "../controllers/productController";

const router = express.Router(); // ✅ FIRST

router.get("/", getProducts); // ✅ must exist
router.get("/:id", getSingleProduct); // ✅ must exist

export default router;