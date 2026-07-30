import Product from '../models/Product.js'

// GET /api/products/
export const getProducts = async (req,res) => {
    try{
        const products = await Product.find()
        res.status(200).json(products)
    }
    catch(error){
        res.status(500).json({message : error.message})
    }
}

// POST /api/products/
export const addProduct = async (req,res) => {
    try{
        const {name, price, category, stock, imageUrl} = req.body;

        if(stock < 0){
            return res.status(400).json({message : 'stock cannot be negative'})
        }
        
        const product = new Product({name, price, category, stock, imageUrl})
        const savedProduct = await product.save()
        res.status(201).json(savedProduct)
    }catch(error){
        res.status(400).json({message :error.message})
    }
}

// PUT /api/products/:id
export const updateProduct = async (req,res) => {
    try{
        const {stock} = req.body
        
        if(stock !== undefined && stock < 0){
            return res.status(400).json({message: 'Stock cannot be negative'})
        }

        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new: true, runValidators: true} // return updated doc and re-run schema validation
        )

        if(!updatedProduct){
            return res.status(404).json({message: 'Product not found'})
        }

        res.status(200).json(updatedProduct)
    }catch(error){

        res.status(400).json({message: error.message})
    }
}

// DELETE /api/products/:id
export const deleteProduct = async (req,res) => {
    try{
        const deletedProduct = await Product.findByIdAndDelete(req.params.id)

        if(!deletedProduct){
            return res.status(404).json({message: 'Product not found'})
        }

        res.status(200).json({message : 'Product deleted Successfully'})
    }catch(error){
        res.status(500).json({message : error.message})
    }
}