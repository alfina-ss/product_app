const express = require('express');
const router = express.Router();
const product = require('../models/product');

router.use(express.json());
router.use(express.urlencoded({ extended: true }));

router.get('/', async (req, res) => {
    try {
        const products = await product.find();
        res.status(200).json({ message: "Get a product", products });
    } catch (error) {
        console.error(error);
        res.status(500).json("failed");
    }
});

router.post('/add', async (req, res) => {
    try {
        const newProduct = new product(req.body);
        const data = await newProduct.save();
        res.status(201).json({ message: "Product added successfully", data });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to add product" });
    }
});

router.put('/update/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const updateData = req.body;
        const updatedProduct = await product.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
        res.json({ updatedProduct });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to update product" });
    }
});

router.delete('/delete/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const deletedProduct = await product.findByIdAndDelete(id);

        if (!deletedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.status(200).json({ message: "Product deleted successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to delete product" });
    }
});

module.exports = router;
