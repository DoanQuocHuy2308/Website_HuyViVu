var express = require('express');
var router = express.Router();
var ctrlUserPoints = require('../controllers/ctrlUserPoints');
const { verifyToken, verifyTokenStaff } = require('../middleware/authToken');

// User operations
router.get('/my-history', verifyToken, ctrlUserPoints.getMyHistory);
router.get('/my-balance', verifyToken, ctrlUserPoints.getMyBalance);

// Admin operations (Add/Subtract points manually)
router.post('/add', verifyToken, verifyTokenStaff, ctrlUserPoints.addPoints);

module.exports = router;
