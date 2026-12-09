const mongoose = require("mongoose");
const {Schema} = mongoose;

const productSchema = new Schema({
    title: {
        type: String,   
        required: true,
        unique: true
    },
    description: { 
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    category: {
    }   
})