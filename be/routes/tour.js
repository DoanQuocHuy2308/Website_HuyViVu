var express = require('express');
var router = express.Router();
var ctrlTour = require('../controllers/ctrlTour');
const { verifyToken, verifyTokenStaff } = require('../middleware/authToken');
const { upload } = require('../middleware/upload');

router.get('/', ctrlTour.getTours);
router.get('/:id', ctrlTour.getTour);
router.post('/add', verifyToken, verifyTokenStaff, upload.array('images', 10), ctrlTour.createTour);
router.put('/update/:id', verifyToken, verifyTokenStaff, upload.array('images', 10), ctrlTour.updateTour);
router.delete('/delete/:id', verifyToken, verifyTokenStaff, ctrlTour.deleteTour);

module.exports = router;
