import mongoose from 'mongoose'
import Product from './Product.js'

const orderSchema = new mongoose.Schema({
    product : {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required : true
    },

    quantity: {
        type: Number,
        required: true,
        min: [1, 'Quantity must be least 1']
    },
    status: {
        type: String,
        enum: ['placed','cancelled'],
        default: 'placed'
    }
  },
  {timestamps: true
  }
)

const Order = mongoose.model('Order', orderSchema)
export default Order