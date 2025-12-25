const mongoose = require('../configs/mongo')();

const LogSchema = new mongoose.Schema({
    open_type: { 
        type: String, 
        enum: ['password', 'face', 'card', 'online'], 
        required: true 
    },
    open_date: { 
        type: Date,
        default: () => {
            const today = new Date();
            return new Date(today.getFullYear(), today.getMonth(), today.getDate());
        }
    },
    open_time: { 
        type: String,
        default: () => new Date().toLocaleTimeString('en-US', { hour12: false })
    },
    card_id: { 
        type: String, 
        required: false,
        default: "" 
    },
    status: { 
        type: Boolean, 
        default: true 
    },
    is_deleted: { 
        type: Boolean, 
        default: false 
    }
}, { timestamps: true });

const LogModel = mongoose.model('Log', LogSchema, "logs");

module.exports = LogModel;
