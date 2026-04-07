import express from "express";
import {
  addToCart,
  getCart,
  removeFromCart,
  increaseQty,
  decreaseQty,
} from "../controllers/cartController";

const router = express.Router();

router.post("/", addToCart);
router.get("/", getCart);
router.delete("/:id", removeFromCart);

// 🔥 IMPORTANT ROUTES
router.put("/increase/:id", increaseQty);
router.put("/decrease/:id", decreaseQty);

export default router;