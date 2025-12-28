var express = require('express');
var router = express.Router();
var ctrlDestinations = require('../controllers/ctrlDestinations');
const { verifyToken, verifyTokenStaff } = require('../middleware/authToken');
const { upload } = require('../middleware/upload');

router.get('/', ctrlDestinations.getDestinations);  
router.get('/:id', ctrlDestinations.getDestination);
router.post('/add', verifyToken, verifyTokenStaff, upload.single('image'), ctrlDestinations.createDestination);
router.put('/update/:id', verifyToken, verifyTokenStaff, upload.single('image'), ctrlDestinations.updateDestination);
router.delete('/delete/:id', verifyToken, verifyTokenStaff, ctrlDestinations.deleteDestination);

module.exports = router;
