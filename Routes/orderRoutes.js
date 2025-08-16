import express from "express";
import { createOrder, getOrders } from "../Controllers/orderController.js";

const router = express.Router();

router.post("/", createOrder); // create new order
router.get("/", getOrders);    // list all orders

export default router;
