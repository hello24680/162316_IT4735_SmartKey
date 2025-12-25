const router = require("express").Router();
const LogController = require('../controllers/log');

router.get('/', LogController.getAllLogs);
router.post('/', LogController.createLog);
router.put('/:id', LogController.updateLog);
router.delete('/:id', LogController.deleteLog);

module.exports = router;