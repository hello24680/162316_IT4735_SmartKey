const router = require("express").Router();
const accountRouter = require('./account');
const cardIDRouter = require('./cardID');
const configRouter = require('./config');
const logRouter = require('./log');
const controlRouter = require('./control');

router.use('/auth', accountRouter);
router.use('/card_id', cardIDRouter);
router.use('/config', configRouter);
router.use('/log', logRouter);
router.use('/control', controlRouter);

module.exports = router;