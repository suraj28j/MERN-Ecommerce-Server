const mongoose = require('mongoose')

const ProductSchema = new mongoose.Schema({
    image: String,
    title: String,
    description: String,
    category: String,
    brand: String,
    price: Number,
    salePrice: Number,
    totalStack: Number
}, { timesstamps: true })

module.exports = mongoose.model("Product", ProductSchema);