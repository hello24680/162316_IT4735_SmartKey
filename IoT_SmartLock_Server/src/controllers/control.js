const LogModel = require('../models/log');
const mqtt = require('../libs/mqtt');
const fs = require("fs");
const path = require("path");
const { compareFaces } = require('../libs/face');
const publicFolder = path.join(__dirname, "../public");


exports.unlockDoor = async (req, res) => {
    mqtt.sendMessage('/iot/20251/mqtt/hedspi', 'U');
    const newLog = new LogModel({
        open_type: 'online',
        status: true
    });

    const savedLog = await newLog.save();
    res.status(200).json({ status: true, message: "Open door" });
}

exports.uploadImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "Error invalid file" });
        }
    
        const imagePath1 = req.file.path;
        const imagePath2 = path.join(publicFolder, 'config.jpg');
        if (!fs.existsSync(imagePath2)) {
            return res.status(404).send('No have config face_id');
        }
    
        const areFacesSame = await compareFaces(imagePath1, imagePath2);
        fs.unlinkSync(imagePath1);
        console.log(areFacesSame);
        
        if (areFacesSame < 0.6) {
            mqtt.sendMessage('/iot/20251/mqtt/hedspi', 'U');
            const newLog = new LogModel({
                open_type: 'face',
                status: true
            });
    
            const savedLog = await newLog.save();
            return res.status(200).json({ distance: areFacesSame, message: "unlock successfully" });
        } else {
            return res.status(200).json({ distance: areFacesSame, message: "unlock fail" });
        }
    }catch(err) {
        return res.status(500).json({message: err.message });
    }
}

exports.uploadConfigImage = async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: "Invalid image file" });
    }

    const tempFilePath = req.file.path;

    const targetFilePath = path.join(publicFolder, "config.jpg");

    // Use copyFile instead of rename to avoid EXDEV error in Docker
    fs.copyFile(tempFilePath, targetFilePath, (err) => {
        if (err) {
            console.error("Error to copy file:", err);
            return res.status(500).json({ message: "Cant save file" });
        }

        // Remove temp file after successful copy
        fs.unlink(tempFilePath, (unlinkErr) => {
            if (unlinkErr) console.error("Error removing temp file:", unlinkErr);
        });

        res.json({ status: true, message: "Save successfully file" });
    });
}

exports.getConfigImage = async (req, res) => {
    const imagePath = path.join(publicFolder, 'config.jpg');
    if (!fs.existsSync(imagePath)) {
        return res.status(404).send('Image not found');
    }
    const image = fs.readFileSync(imagePath);
    res.setHeader('Content-Type', 'image/jpeg');
    res.send(image);
}