var express = require('express');
var router = express.Router();
var ctrlTourImages = require('../controllers/ctrlTourImages');
const { verifyToken, verifyTokenStaff } = require('../middleware/authToken');
const { upload } = require('../middleware/upload');

router.get('/', ctrlTourImages.getAllImages);
router.get('/:tourId', ctrlTourImages.getImages);

// Add images to a tour
router.post('/add/:tourId', verifyToken, verifyTokenStaff, upload.array('images', 10), ctrlTourImages.addImages);

// Update a single image
router.put('/update/:id', verifyToken, verifyTokenStaff, upload.single('image'), ctrlTourImages.updateImage);

// Update ALL images for a tour
router.put('/update-all/:tourId', verifyToken, verifyTokenStaff, upload.array('images', 10), ctrlTourImages.updateAllImages);

// Delete a single image
router.delete('/delete/:id', verifyToken, verifyTokenStaff, ctrlTourImages.deleteImage);

// Delete all images for a tour
router.delete('/delete-all/:tourId', verifyToken, verifyTokenStaff, ctrlTourImages.deleteAllImages);

module.exports = router;
