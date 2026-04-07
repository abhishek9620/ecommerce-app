import express from "express";
import {
  placeOrder,
  getOrders,
  getOrderDetails,
  cancelOrder,
} from "../controllers/orderController";

const router = express.Router();

router.post("/", placeOrder);
router.get("/", getOrders);
router.get("/:id", getOrderDetails);
router.put("/cancel/:id", cancelOrder);

export default router;