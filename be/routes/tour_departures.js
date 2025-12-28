var express = require('express');
var router = express.Router();
var ctrlTourDepartures = require('../controllers/ctrlTourDepartures');
const { verifyToken, verifyTokenStaff } = require('../middleware/authToken');

router.get('/:tourId', ctrlTourDepartures.getDepartures);
router.post('/add/:tourId', verifyToken, verifyTokenStaff, ctrlTourDepartures.createDeparture);
router.put('/update/:id', verifyToken, verifyTokenStaff, ctrlTourDepartures.updateDeparture);
router.delete('/delete/:id', verifyToken, verifyTokenStaff, ctrlTourDepartures.deleteDeparture);
router.delete('/delete-all/:tourId', verifyToken, verifyTokenStaff, ctrlTourDepartures.deleteAllDepartures);

module.exports = router;
