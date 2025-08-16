const router = require('express').Router();
const ctrl   = require('../controllers/applicationController');
const verifyToken = require('../middleware/verifyToken');
const appCtrl = require('../controllers/applicationController');


router.post('/', appCtrl.create);
router.get('/',     appCtrl.listByUser);

module.exports = router;
