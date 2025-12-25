const router = require("express").Router();
const ControlController = require('../controllers/control');
const upload = require("../middlewares/multer");

router.get('/unlock', ControlController.unlockDoor);
router.post('/image',upload.single("image"), ControlController.uploadConfigImage)
router.get('/image', ControlController.getConfigImage)
router.post('/upload',upload.single("image"), ControlController.uploadImage )


module.exports = router;