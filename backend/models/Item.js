import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    type: {
        type: String,
        enum: ["Lost", "Found"],
        required: true
    },

    location: {
        type: String,
        required: true
    },

    date: {
        type: Date,
        required: true
    },

    image: {
        type: String,
        default: ""
    },

    contact: {
        type: String,
        required: true
    },

    status: {
        type: String,
        enum: ["Active", "Claimed", "Resolved"],
        default: "Active"
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }

}, { timestamps: true });

const Item = mongoose.model("Item", itemSchema);

export default Item;