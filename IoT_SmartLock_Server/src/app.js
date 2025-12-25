const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { expressjwt } = require('express-jwt');
const routes = require('./routers/web');
dotenv.config();
const loadModels = require('./libs/face').loadModels;

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use((err, req, res, next) => {
    if (err) {
        return res.status(500).json({
            status: false,
            message: "Server has error! Internal server",
            content: err
        });
    }
    console.log("Server has error: " + err);
    next(err);
});

app.use(process.env.PREFIX_API_VERSION, routes);

// app.use(
//     expressjwt({
//         secret,
//         algorithms: ['HS256']
//     }).unless({
//         path: ['/data/restaurant', '/data/dish']
//     })
// );

const PORT = process.env.PORT;
loadModels()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`App running in ${PORT} ...`);
        });
    })
    .catch((err) => {
        console.error("Error when load model:", err);
    });