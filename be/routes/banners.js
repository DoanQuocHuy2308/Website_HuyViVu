var express = require('express');
var router = express.Router();
var ctrlBanners = require('../controllers/ctrlBanners');
const { verifyToken, verifyTokenStaff } = require('../middleware/authToken');
const { upload } = require('../middleware/upload');

// Public routes
router.get('/active', ctrlBanners.getAllActiveBanners);

// Admin/Staff routes
router.get('/', verifyToken, verifyTokenStaff, ctrlBanners.getAllBanners);
router.get('/:id', verifyToken, verifyTokenStaff, ctrlBanners.getBannerById);
router.post('/add', verifyToken, verifyTokenStaff, upload.single('image'), ctrlBanners.createBanner);
router.put('/update/:id', verifyToken, verifyTokenStaff, upload.single('image'), ctrlBanners.updateBanner);
router.delete('/delete/:id', verifyToken, verifyTokenStaff, ctrlBanners.deleteBanner);

module.exports = router;
