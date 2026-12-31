import Item from "../models/Item.js";

// CREATE ITEM

export const createItem = async (req, res) => {

    try {

        const {
            title,
            description,
            category,
            type,
            location,
            date,
            image,
            contact
        } = req.body;

        const item = await Item.create({

            title,
            description,
            category,
            type,
            location,
            date,
            image,
            contact,
            user: req.user.id

        });

        res.status(201).json({
            message: "Item reported successfully",
            item
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// GET ALL ITEMS

export const getItems = async (req, res) => {

    try {

        const { type, category, search } = req.query;

        let filter = {};

        if (type) {
            filter.type = type;
        }

        if (category) {
            filter.category = category;
        }

        if (search) {

            filter.$or = [
                { title: { $regex: search, $options: "i" } },
                { description: { $regex: search, $options: "i" } },
                { location: { $regex: search, $options: "i" } }
            ];

        }

        const items = await Item.find(filter)
            .populate("user", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json(items);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// GET SINGLE ITEM

export const getSingleItem = async (req, res) => {

    try {

        const item = await Item.findById(req.params.id)
            .populate("user", "name email");

        if (!item) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        res.status(200).json(item);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// UPDATE ITEM

export const updateItem = async (req, res) => {

    try {

        const item = await Item.findById(req.params.id);

        if (!item) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        if (
            item.user.toString() !== req.user.id &&
            req.user.role !== "admin"
        ) {
            return res.status(403).json({
                message: "Not authorized"
            });
        }

        const allowedFields = [
            "title",
            "description",
            "category",
            "type",
            "location",
            "date",
            "image",
            "contact",
            "status"
        ];

        const updateData = {};

        allowedFields.forEach(field => {

            if (req.body[field] !== undefined) {
                updateData[field] = req.body[field];
            }

        });

        const updatedItem = await Item.findByIdAndUpdate(
            req.params.id,
            updateData,
            {
                new: true,
                runValidators: true
            }
        );

        res.status(200).json({
            message: "Item updated successfully",
            updatedItem
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};




// DELETE ITEM

export const deleteItem = async (req, res) => {

    try {

        const item = await Item.findById(req.params.id);

        if (!item) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        if (item.user.toString() !== req.user.id && req.user.role !== "admin") {
            return res.status(403).json({
                message: "Not authorized"
            });
        }

        await Item.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Item deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};