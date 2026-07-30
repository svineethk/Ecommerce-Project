import dotenv from 'dotenv'
import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import productRoutes from './routes/productRoutes.js'
import orderRoutes from './routes/orderRoutes.js'

dotenv.config()
const app = express()
const PORT = process.env.PORT || 5000
const MONGO_URI = process.env.MONGO_URI

app.use(cors())
app.use(express.json())

const connectDB = async () => {
    try {
        await mongoose.connect(MONGO_URI)
        console.log('Database Connected to the Backend')
    } catch (error) {
        console.error(`Problem with connecting Database: ${error.message}`)
        process.exit(1)
    }
}

const startServer = async () => {
    await connectDB()
    app.listen(PORT, () => {
        console.log(`Backend Connected to the PORT ${PORT}`)
    })
}

startServer()

app.use('/api/products', productRoutes)
app.use('/api/orders' , orderRoutes)

export default connectDB