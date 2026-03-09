import Product from "../models/product.js";
import { isAdmin } from "./userController.js";

export async function createProduct (req, res) {

    if (isAdmin(req) == false){
        res.status(403).json({ message: 'User not authorized' });
        return;
    }

    try {
        const productData = req.body;
        const product = new Product(productData);
        await product.save();
        res.status(201).json({
            message: 'Product created successfully',
            product: product
        });
    } catch (error) {
        console.error('Error creating product:', error);
        res.status(500).json( { message: 'Fail to create Product' } );
    }
}   


export async function getProducts(req, res) {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (error) {
        console.error('Error fetching products:', error);
        res.status(500).json({ message: 'Failed to fetch products' });
    }
}


export async function deleteProduct(req, res) {

    if (isAdmin(req) == false) {
        res.status(403).json({ message: 'User not authorized' });
        return;
    }

    try {
        const productId = req.params.productId;
        await Product.deleteOne ({
            productId : productId
        });
        res.json({ message: 'Product deleted successfully' });
    } catch (error) {
        console.error('Error deleting product:', error);
        res.status(500).json({ message: 'Failed to delete product' });
    }
}


export async function updateProduct(req, res) {

    if (isAdmin(req) == false) {
        res.status(403).json({ message: 'User not authorized' });
        return;
    }

    try {
        const productId = req.params.productId;
        const updatedData = req.body;
        await Product.updateOne ({
            productId : productId
        }, updatedData);
        res.json({ message: 'Product updated successfully' });
    } catch (error) {
        console.error('Error updating product:', error);
        res.status(500).json({ message: 'Failed to update product' });
    }
}


export async function getProductById(req, res) {
    try {
        const productId = req.params.productId;
        const product = await Product.findOne({
            productId : productId
        });
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json(product);
    } catch (error) {
        console.error('Error fetching product:', error);
        res.status(500).json({ message: 'Failed to fetch product' });
    }
}