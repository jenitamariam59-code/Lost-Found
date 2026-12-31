import mongoose from "mongoose";

const claimSchema = new mongoose.Schema(
    {
        item: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Item",
            required: true
        },

        claimant: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        claimDescription: {
            type: String,
            required: true
        },

        status: {
            type: String,
            enum: ["Pending", "Approved", "Rejected", "Returned"],
            default: "Pending"
        }
    },
    {
        timestamps: true
    }
);

const Claim = mongoose.model("Claim", claimSchema);

export default Claim;