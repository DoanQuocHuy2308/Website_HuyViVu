var express = require('express');
var router = express.Router();
var ctrlServiceImages = require('../controllers/ctrlServiceImages');
const { verifyToken, verifyTokenStaff } = require('../middleware/authToken');
const { upload } = require('../middleware/upload');

// Public
router.get('/:serviceId', ctrlServiceImages.getImagesByServiceId);

// Admin/Staff
router.post('/add', verifyToken, verifyTokenStaff, upload.array('images', 10), ctrlServiceImages.addServiceImages);
router.put('/update/:id', verifyToken, verifyTokenStaff, upload.single('image'), ctrlServiceImages.updateServiceImage);
router.delete('/delete/:id', verifyToken, verifyTokenStaff, ctrlServiceImages.deleteServiceImage);
router.delete('/delete-by-service/:serviceId', verifyToken, verifyTokenStaff, ctrlServiceImages.deleteImagesByServiceId);

module.exports = router;
