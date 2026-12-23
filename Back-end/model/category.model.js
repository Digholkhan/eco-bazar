const mongoose = require('mongoose');
const { Schema } = mongoose;


const categorySchema = new Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    image: {
        type: String,
        required: true,
        trim: true
    },

}, {timestamps: true})

module.exports = mongoose.model('Category', categorySchema);