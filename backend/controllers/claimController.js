import Claim from "../models/Claim.js";
import Item from "../models/Item.js";

// SUBMIT CLAIM

export const createClaim = async (req, res) => {
    try {
        const { claimDescription } = req.body;
        const { itemId } = req.params;

        const item = await Item.findById(itemId);

        if (!item) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        if (item.type !== "Found") {
            return res.status(400).json({
                message: "Only found items can be claimed"
            });
        }

        if (item.status !== "Active") {
            return res.status(400).json({
                message: "This item is no longer available for claiming"
            });
        }

        if (item.user.toString() === req.user.id) {
            return res.status(400).json({
                message: "You cannot claim your own reported item"
            });
        }

        if (!claimDescription || !claimDescription.trim()) {
            return res.status(400).json({
                message: "Claim description is required"
            });
        }

        const existingClaim = await Claim.findOne({
            item: itemId,
            claimant: req.user.id,
            status: { $in: ["Pending", "Approved"] }
        });

        if (existingClaim) {
            return res.status(400).json({
                message: "You have already submitted a claim for this item"
            });
        }

        const claim = await Claim.create({
            item: itemId,
            claimant: req.user.id,
            claimDescription
        });

        res.status(201).json({
            message: "Claim submitted successfully",
            claim
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to submit claim",
            error: error.message
        });
    }
};


// GET MY CLAIMS

export const getMyClaims = async (req, res) => {
    try {
        const claims = await Claim.find({
            claimant: req.user.id
        })
            .populate("item")
            .sort({ createdAt: -1 });

        res.status(200).json(claims);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch your claims",
            error: error.message
        });
    }
};


// GET CLAIMS FOR MY REPORTED ITEMS

export const getClaimsForMyItems = async (req, res) => {
    try {
        const myItems = await Item.find({
            user: req.user.id
        }).select("_id");

        const itemIds = myItems.map(item => item._id);

        const claims = await Claim.find({
            item: { $in: itemIds }
        })
            .populate("item")
            .populate("claimant", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json(claims);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch item claims",
            error: error.message
        });
    }
};


// APPROVE OR REJECT CLAIM

export const updateClaimStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!["Approved", "Rejected"].includes(status)) {
            return res.status(400).json({
                message: "Invalid claim status"
            });
        }

        const claim = await Claim.findById(req.params.id)
            .populate("item");

        if (!claim) {
            return res.status(404).json({
                message: "Claim not found"
            });
        }

        // Only item owner can approve or reject

        if (claim.item.user.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You are not authorized to manage this claim"
            });
        }

        if (claim.status !== "Pending") {
            return res.status(400).json({
                message: "This claim has already been processed"
            });
        }

        if (status === "Approved") {

            const alreadyApproved = await Claim.findOne({
                item: claim.item._id,
                status: "Approved"
            });

            if (alreadyApproved) {
                return res.status(400).json({
                    message: "Another claim has already been approved"
                });
            }

            claim.item.status = "Claimed";
            await claim.item.save();
        }

        claim.status = status;

        await claim.save();

        res.status(200).json({
            message: `Claim ${status.toLowerCase()} successfully`,
            claim
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update claim status",
            error: error.message
        });
    }
};


// MARK ITEM AS RETURNED

export const returnClaimedItem = async (req, res) => {
    try {
        const claim = await Claim.findById(req.params.id)
            .populate("item");

        if (!claim) {
            return res.status(404).json({
                message: "Claim not found"
            });
        }

        if (claim.item.user.toString() !== req.user.id) {
            return res.status(403).json({
                message: "Only the item owner can mark it as returned"
            });
        }

        if (claim.status !== "Approved") {
            return res.status(400).json({
                message: "Only approved claims can be marked as returned"
            });
        }

        claim.status = "Returned";
        await claim.save();

        claim.item.status = "Resolved";
        await claim.item.save();

        // Reject any other pending claims for the same item

        await Claim.updateMany(
            {
                item: claim.item._id,
                _id: { $ne: claim._id },
                status: "Pending"
            },
            {
                $set: { status: "Rejected" }
            }
        );

        res.status(200).json({
            message: "Item successfully marked as returned",
            claim
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to return item",
            error: error.message
        });
    }
};