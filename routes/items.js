const express = require("express");
const mongoose = require("mongoose");
const Item = require("../models/Item");

const router = express.Router();

// get /api/items
router.get("/", async (req, res, next) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (e) {
    next(e);
  }
});

// get /api/items/:id
router.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: "Invalid id" });
    }

    const item = await Item.findById(id);
    if (!item) return res.status(404).json({ error: "Item not found" });

    res.json(item);
  } catch (e) {
    next(e);
  }
});

// post /api/items
router.post("/", async (req, res, next) => {
  try {
    const { name, price } = req.body;
    if (!name) return res.status(400).json({ error: "name is required" });

    const created = await Item.create({ name, price });
    res.status(201).json(created);
  } catch (e) {
    next(e);
  }
});

// put /api/items/:id
router.put("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: "Invalid id" });
    }

    const updated = await Item.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true
    });

    if (!updated) return res.status(404).json({ error: "Item not found" });

    res.json(updated);
  } catch (e) {
    next(e);
  }
});

// delete /api/items/:id
router.delete("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: "Invalid id" });
    }

    const deleted = await Item.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ error: "Item not found" });

    res.json({ deleted: true, id });
  } catch (e) {
    next(e);
  }
});

module.exports = router;