const jwt = require('jsonwebtoken');
const bcrypt = require('../libs/ctypto');
const AccountModel = require('../models/account');
const SECRET_KEY = process.env.SECRET_KEY;

exports.register = async (req, res) => {
    const { email, password } = req.body;

    const existingAccount = await AccountModel.findOne({ email });
    if (existingAccount) {
        return res.status(400).json({ message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password);
    const newAccount = await AccountModel.create({ email, password: hashedPassword });

    const token = jwt.sign({ id: newAccount._id, email: newAccount.email }, SECRET_KEY);
    res.status(201).json({ token });
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const account = await AccountModel.findOne({ email, is_deleted: false });
        if (!account) {
            return res.status(404).json({ message: "Account not found" });
        }

        const isMatch = await bcrypt.verify(password, account.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid password" });
        }

        const token = jwt.sign({ id: account._id, email: account.email }, SECRET_KEY);
        return res.status(200).json({ token });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
