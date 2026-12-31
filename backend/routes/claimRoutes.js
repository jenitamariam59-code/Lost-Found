import express from "express";

import {
    createClaim,
    getMyClaims,
    getClaimsForMyItems,
    updateClaimStatus,
    returnClaimedItem
} from "../controllers/claimController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Submit claim for an item
router.post("/:itemId", authMiddleware, createClaim);

// View claims submitted by logged-in user
router.get("/my-claims", authMiddleware, getMyClaims);

// View claims on items reported by logged-in user
router.get("/received", authMiddleware, getClaimsForMyItems);

// Approve or reject claim
router.put("/:id/status", authMiddleware, updateClaimStatus);

// Mark approved item as returned
router.put("/:id/return", authMiddleware, returnClaimedItem);

export default router;