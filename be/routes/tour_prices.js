var express = require('express');
var router = express.Router();
var ctrlTourPrices = require('../controllers/ctrlTourPrices');
const { verifyToken, verifyTokenStaff } = require('../middleware/authToken');

router.get('/:departureId', ctrlTourPrices.getPrices);
router.post('/add/:departureId', verifyToken, verifyTokenStaff, ctrlTourPrices.createPrice);
router.put('/update/:id', verifyToken, verifyTokenStaff, ctrlTourPrices.updatePrice);
router.delete('/delete/:id', verifyToken, verifyTokenStaff, ctrlTourPrices.deletePrice);

module.exports = router;
