const mqtt = require('mqtt');
const dotenv = require('dotenv');
dotenv.config();

const brokerUrl = process.env.MQTT_SERVER;

const client = mqtt.connect(brokerUrl);

exports.receiveMessage = (topic, callback) => {
    client.subscribe(topic, (err) => {
        if (err) {
            console.error("Failed to subscribe to topic:", err);
        } else {
            console.log(`Subscribed to topic: ${topic}`);
        }
    });
    client.on("message", async (receivedTopic, message) => {
        if (receivedTopic === topic) {
            const messageContent = message.toString();
            console.log(`Received message from ${receivedTopic}: ${messageContent}`);
            if (typeof callback === "function") {
                try {
                    await callback(messageContent);
                } catch (error) {
                    console.error("Error in callback:", error);
                }
            }
        }
    });
};

exports.sendMessage = (topic, message, isJson = false) => {   
    client.publish(topic, isJson ? JSON.stringify(message) : message, (err) => {
        if (err) { 
            console.error("Failed to publish message:", err);
        } else {
            console.log(`Message published to topic ${topic}`);
        }
    });
}


exports.mqttError = () => {
    client.on("error", (err) => {
        console.error("MQTT Publisher Error:", err);
    });
}
