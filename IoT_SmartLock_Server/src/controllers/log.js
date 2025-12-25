const LogModel = require('../models/log');
const CardIDModel = require('../models/cardId');

const getAllLogs = async (req, res) => {
    const logs = await LogModel.find({ is_deleted: false });
    res.status(200).json(logs);
};

const createLog = async (req, res) => {
    var { open_type, card_id, status } = req.body;
    const newLog = new LogModel({
        open_type,
        card_id,
        status
    });

    const savedLog = await newLog.save();
    res.status(201).json(savedLog);
    try {

    } catch (error) {
        res.status(400).json({ message: 'Error creating log', error });
    }
};

const updateLog = async (req, res) => {
    const { id } = req.params;
    const updateData = req.body;

    const updatedLog = await LogModel.findByIdAndUpdate(
        id,
        { ...updateData, updated_at: new Date() },
        { new: true }
    );

    if (!updatedLog) {
        return res.status(404).json({ message: 'Log not found' });
    }

    return res.status(200).json(updatedLog);
};

const deleteLog = async (req, res) => {
    const { id } = req.params;

    const deletedLog = await LogModel.findById(id);
    
    if (!deletedLog) {
        return res.status(404).json({ message: 'Log not found' });
    }
    deletedLog.is_deleted = true;
    await deletedLog.save();

    return res.status(200).json(deletedLog);
};

module.exports = {
    getAllLogs,
    createLog,
    updateLog,
    deleteLog
};
