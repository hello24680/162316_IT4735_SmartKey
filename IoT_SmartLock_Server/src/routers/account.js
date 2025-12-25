const router = require("express").Router();
const AccountController = require('../controllers/account');

router.post('/login', AccountController.login);
router.post('/register', AccountController.register);

module.exports = router;