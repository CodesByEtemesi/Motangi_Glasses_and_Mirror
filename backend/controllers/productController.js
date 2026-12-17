
import {v2 as cloudinary} from 'cloudinary';
import productModel from '../models/productModel.js';
// import cloudinary from "../utils/cloudinary.js";

// Function for ADD PRODUCT
const addProduct = async (req, res) => {
    try {

        const { name, description, price, category, subcategory,sizes,bestseller } = req.body;

        const image1 = req.files.image1 && req.files.image1[0].path;
        const image2 = req.files.image2 && req.files.image2[0].path;
        const image3 = req.files.image3 && req.files.image3[0].path;
        const image4 = req.files.image4 && req.files.image4[0].path;

        const images = [image1, image2, image3, image4].filter((item) => item !== undefined);

        let imagesUrl = await Promise.all(images.map(async (image) => {
            let result = await cloudinary.uploader.upload(image, {resource_type: "image"});
            return result.secure_url;
        }));

        const productData = {
            name,
            description,
            price: Number(price),
            category,
            subcategory,
            size:JSON.parse(sizes),
            bestseller: bestseller === 'true' ? true : false,
            image: imagesUrl,
            date: Date.now()
        };

        console.log(productData);

        const product = new productModel(productData);
        await product.save();

        res.status(200).json({ message: "Product Added Successfully", product: productData });
    } catch (error) { 
        console.log(error);
        res.json({ success: false, message:error.message });
    }

}

// Function for GET ALL PRODUCTS/LIST PRODUCTS
const listProducts = async (req, res) => {

    try {
        const products = await productModel.find({});
        res.status(200).json({success: true, products});

     } catch (error) { 
        console.log(error);
        res.json({ success: false, message:error.message });
      }


}

// Function for removing a product
const removeProduct = async (req, res) => {

    try{
        await productModel.findByIdAndDelete(req.body.id);
        res.status(200).json({success: true, message: "Product Removed Successfully"});
    } catch (error) {
        console.log(error);
        res.json({ success: false, message:error.message });
    }

}

// Functioin for single product details
const singleProduct = async (req, res) => {

    try {

        const {productId} = req.body;
        const product = await productModel.findById(productId);
        res.status(200).json({success: true, product}); 

    } catch (error) {
        console.log(error);
        res.json({ success: false, message:error.message });
    }

}

export {
    addProduct,
    listProducts,
    removeProduct,
    singleProduct
}