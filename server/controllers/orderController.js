import Order from "../models/Order.js";
import Product from "../models/Product.js";

export const placeOrder = async (req,res) => {
    try{
        const {productId, quantity} =req.body

        const product = await Product.findById(productId)
        if(!product){
            return res.status(404).json({message: 'Product Not Found'})
        }

        if(product.stock < quantity){
            return res.status(400).json({message : 'Not Enough Stock Available'})
        }

        product.stock -= quantity
        await product.save()

        const order = new Order({product:productId, quantity})
        const savedOrder = await order.save()

        res.status(201).json(savedOrder)
    }
    catch(error){
        res.status(400).json({message: error.message})
    }
}

export default placeOrder