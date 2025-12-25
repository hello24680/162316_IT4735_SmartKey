const mongoose = require('../configs/mongo')();

const AccountSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        validate: {
            validator: function (value) {
                return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
            },
            message: 'Invalid email address',
        },
    },
    password: { type: String, required: true },
    is_deleted: { type: Boolean, default: false }
}, { timestamps: true });

const AccountModel = mongoose.model('Accounts', AccountSchema, "accounts");

module.exports = AccountModel;