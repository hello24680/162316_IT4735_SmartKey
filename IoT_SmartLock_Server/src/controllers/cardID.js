const CardIDModel = require('../models/cardId');
const mqtt = require('../libs/mqtt');

exports.getAllCardIDs = async (req, res) => {
    const cardIds = await CardIDModel.find({ is_deleted: false });
    res.status(200).json(cardIds);
};

exports.createCardID = async (req, res) => {
    const { id_card } = req.body;
    const newCardID = await CardIDModel.create({ id_card });
    mqtt.sendMessage('/iot/20251/mqtt/hedspi', 'C');
    res.status(201).json(newCardID);
};

exports.updateCardID = async (req, res) => {
    const { id } = req.params;
    const { id_card } = req.body;

    const updatedCardID = await CardIDModel.findByIdAndUpdate(id, { id_card }, { new: true });
    if (!updatedCardID) {
        return res.status(404).json({ message: "CardID not found" });
    }
    mqtt.sendMessage('/iot/20251/mqtt/hedspi', 'C');
    return res.status(200).json(updatedCardID);
};

exports.deleteCardID = async (req, res) => {
    const { id } = req.params;
    console.log(id);
    
    const deletedCardID = await CardIDModel.findByIdAndUpdate(id, { is_deleted: true }, { new: true });
    if (!deletedCardID) {
        return res.status(404).json({ message: "CardID not found" });
    }
    mqtt.sendMessage('/iot/20251/mqtt/hedspi', 'C');
    return res.status(200).json({ message: "CardID deleted successfully" });
};
