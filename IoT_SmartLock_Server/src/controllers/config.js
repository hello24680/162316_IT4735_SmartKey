const ConfigModel = require('../models/config');
const mqtt = require('../libs/mqtt');

exports.updateConfig = async (req, res) => {
    const { password } = req.body;
    const data = await ConfigModel.findOne();

    if (!data) {
        await ConfigModel.create({
            config_password: password,
            config_face_image: 'config.jpg'
        });
    } else {
        data.config_password = password;
    }
    await data.save();
    mqtt.sendMessage('/iot/20251/mqtt/hedspi', 'D');
    res.status(200).json({ message: 'Success' });
};

exports.getConfig = async (req, res) => {
    const data = await ConfigModel.findOne();
    return res.status(200).json(data)
}