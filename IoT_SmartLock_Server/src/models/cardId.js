const mongoose = require('../configs/mongo')();

const CardIDSchema = new mongoose.Schema({
    id_card: { 
        type: String, 
        required: true,
        unique: true
    },
    is_deleted: { 
        type: Boolean, 
        default: false 
    }
}, { timestamps: true });

const CardIDModel = mongoose.model('CardIDS', CardIDSchema, "cardIds");

module.exports = CardIDModel;