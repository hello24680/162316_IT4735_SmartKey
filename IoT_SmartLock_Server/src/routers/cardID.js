const router = require("express").Router();
const CardIDController = require('../controllers/cardID');

router.get('/', CardIDController.getAllCardIDs);
router.post('/', CardIDController.createCardID);
router.put('/:id', CardIDController.updateCardID);
router.delete('/:id', CardIDController.deleteCardID);

module.exports = router;