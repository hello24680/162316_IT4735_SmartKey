const path = require("path");
const faceapi = require("face-api.js");
const canvas = require("canvas");
const { Canvas, Image, ImageData } = canvas;

faceapi.env.monkeyPatch({ Canvas, Image, ImageData });

async function loadModels() {
    const modelPath = path.join(__dirname, "../../weights");
    await faceapi.nets.ssdMobilenetv1.loadFromDisk(modelPath);
    await faceapi.nets.faceLandmark68Net.loadFromDisk(modelPath);
    await faceapi.nets.faceRecognitionNet.loadFromDisk(modelPath);

    await faceapi.tf.setBackend('cpu');
    await faceapi.tf.ready();
}

async function compareFaces(imagePath1, imagePath2) {
    const [img1, img2] = await Promise.all([
        canvas.loadImage(imagePath1),
        canvas.loadImage(imagePath2)
    ]);

    const [descriptor1, descriptor2] = await Promise.all([
        faceapi.detectSingleFace(img1).withFaceLandmarks().withFaceDescriptor(),
        faceapi.detectSingleFace(img2).withFaceLandmarks().withFaceDescriptor()
    ]);

    if (!descriptor1) {
        throw new Error("No face in image 1");
    }

    if (!descriptor2) {
        throw new Error("No face in image 2");
    }

    const distance = faceapi.euclideanDistance(descriptor1.descriptor, descriptor2.descriptor);
    return distance;
}


module.exports = {
    loadModels,
    compareFaces
}



