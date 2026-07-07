const mongoose = require('mongoose');
const mobileSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    brand: {    
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true, 
    },
    Modelyear: {
        type: Number,
        required: true, 
    },
});
module.exports = mongoose.model('Mobile', mobileSchema);