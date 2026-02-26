import mongoose from "mongoose";
import Product from "../models/Product.js";


export async function getProducts (_,res){
    try {
        const products = await Product.find();
        res.status(200).json({success:true,data:products})
        
    } catch (error) {
        console.log("Error in getting products", error.message)
        res.status(500).json({success:false,message:"Server Error"})
    }

}

export async function createProduct (req,res){

    const product = req.body;

    if(!product.name || !product.price || !product.image){
        return res.status(400).json({success:false,message:"Please provide all the fields"})
    }

    const newProduct = new Product(product);

    try {
        await newProduct.save();
        res.status(201).json({success:true,data:newProduct});
        
    } catch (error) {
        console.log("Error in create product", error.message);
        res.status(500).json({success:false,message:"Server Error"})
        
    }
}

export async function updateProduct (req,res){
    const {id} = req.params;

    const product = req.body;

    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({success:false,message:"Product not found"})
    }

    try {
        const updatedProduct = await Product.findByIdAndUpdate(id,product,{new:true});
        res.status(200).json({success:true,data:updatedProduct,message:"Product updated successfully"});
        
    } catch (error) {
        console.log("Error in update product", error.message);
        res.status(500).json({success:false,message:"Server Error"})
        
    }
}

export async function deleteProduct (req,res){
    
    const {id} = req.params;

    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({success:false,message:"Product not found"})

    }

    try {
        await Product.findByIdAndDelete(id);
        res.status(200).json({success:true,message:"Product deleted successfully"});
        
    } catch (error) {
        console.log("Error in delete product", error.message);
        res.status(500).json({success:false,message:"Server Error"})
        
    } 

}