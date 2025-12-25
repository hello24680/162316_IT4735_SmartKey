const router = require("express").Router();
const ConfigController = require('../controllers/config');

router.get('/', ConfigController.getConfig);
router.post('/', ConfigController.updateConfig);

module.exports = router;