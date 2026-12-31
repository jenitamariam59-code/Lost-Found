import express from "express";

import {
    createItem,
    getItems,
    getSingleItem,
    updateItem,
    deleteItem
} from "../controllers/itemController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getItems);

router.get("/:id", getSingleItem);

router.post("/", authMiddleware, createItem);

router.put("/:id", authMiddleware, updateItem);

router.delete("/:id", authMiddleware, deleteItem);

export default router;