const express = require('express');
const router = express.Router();
const products = require('../Models/Products');

//Inserting(Creating) Data:
router.post("/insertproduct", async (req, res) => {
    const { ProductName, ProductPrice, ProductBarcode, ProductQuantity } = req.body;

    try {
        const pre = await products.findOne({ ProductBarcode: ProductBarcode })
        console.log(pre);

        if (pre) {
            pre.ProductQuantity = (pre.ProductQuantity || 1) + (ProductQuantity !== undefined ? Number(ProductQuantity) : 1);
            await pre.save();
            res.status(201).json(pre);
            console.log("Quantity Incremented for:", pre);
        }
        else {
            const newQuantity = ProductQuantity !== undefined ? Number(ProductQuantity) : 1;
            const addProduct = new products({ ProductName, ProductPrice, ProductBarcode, ProductQuantity: newQuantity })

            await addProduct.save();
            res.status(201).json(addProduct)
            //console.log(addProduct)
        }
    }
    catch (err) {
        console.log(err)
    }
})

//Getting(Reading) Data:
router.get('/products', async (req, res) => {

    try {
        const getProducts = await products.find({})
        //console.log(getProducts);
        res.status(201).json(getProducts);
    }
    catch (err) {
        console.log(err);
    }
})

//Getting(Reading) individual Data:
router.get('/products/:id', async (req, res) => {

    try {
        const getProduct = await products.findById(req.params.id);
        //console.log(getProduct);
        res.status(201).json(getProduct);
    }
    catch (err) {
        console.log(err);
    }
})

//Editing(Updating) Data:
router.put('/updateproduct/:id', async (req, res) => {
    const { ProductName, ProductPrice, ProductBarcode, ProductQuantity } = req.body;

    try {
        const updateProducts = await products.findByIdAndUpdate(req.params.id, { ProductName, ProductPrice, ProductBarcode, ProductQuantity }, { new: true });
        console.log("Data Updated");
        res.status(201).json(updateProducts);
    }
    catch (err) {
        console.log(err);
    }
})

//Update Quantity specifically
router.put('/updatequantity/:id', async (req, res) => {
    const { action } = req.body;
    try {
        const product = await products.findById(req.params.id);
        if (!product) return res.status(404).json("Product not found");

        if (action === "increment") {
            const currentQty = product.ProductQuantity !== undefined ? product.ProductQuantity : 1;
            product.ProductQuantity = currentQty + 1;
        } else if (action === "decrement") {
            const currentQty = product.ProductQuantity !== undefined ? product.ProductQuantity : 1;
            product.ProductQuantity = Math.max(0, currentQty - 1);
        }
        await product.save();
        res.status(201).json(product);
    } catch (err) {
        console.log(err);
    }
})

//Deleting Data:
router.delete('/deleteproduct/:id', async (req, res) => {

    try {
        const deleteProduct = await products.findByIdAndDelete(req.params.id);
        console.log("Data Deleted");
        res.status(201).json(deleteProduct);
    }
    catch (err) {
        console.log(err);
    }
})


module.exports = router;