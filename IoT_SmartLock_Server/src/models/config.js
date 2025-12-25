const mongoose = require('../configs/mongo')();

const ConfigSchema = new mongoose.Schema({
    config_password: { 
        type: String, 
        required: true 
    },
    config_face_image: { 
        type: String, 
        required: true 
    },
    is_deleted: { 
        type: Boolean, 
        default: false 
    }
}, { timestamps: true });

const ConfigModel = mongoose.model('Configs', ConfigSchema, "configs");

module.exports = ConfigModel;