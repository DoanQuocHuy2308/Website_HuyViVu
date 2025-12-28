var express = require('express');
var router = express.Router();
var ctrlTourReviews = require('../controllers/ctrlTourReviews');
const { verifyToken } = require('../middleware/authToken');
const { upload } = require('../middleware/upload');

// Get reviews (Public)
router.get('/:tourId', ctrlTourReviews.getReviews);

// Add review (Any authenticated user)
router.post('/add', verifyToken, upload.single('image'), ctrlTourReviews.createReview);

// Update review (Owner or Admin)
router.put('/update/:id', verifyToken, upload.single('image'), ctrlTourReviews.updateReview);

// Delete review (Owner or Admin)
router.delete('/delete/:id', verifyToken, ctrlTourReviews.deleteReview);

module.exports = router;
