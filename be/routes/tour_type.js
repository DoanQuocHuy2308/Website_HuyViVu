var express = require('express');
var router = express.Router();
var ctrlTourType = require('../controllers/ctrlTourType');
const { verifyToken, verifyTokenStaff } = require('../middleware/authToken');

router.get('/', ctrlTourType.getTourTypes);
router.get('/:id', ctrlTourType.getTourType);
router.post('/add', verifyToken, verifyTokenStaff, ctrlTourType.createTourType);
router.put('/update/:id', verifyToken, verifyTokenStaff, ctrlTourType.updateTourType);
router.delete('/delete/:id', verifyToken, verifyTokenStaff, ctrlTourType.deleteTourType);

module.exports = router;
