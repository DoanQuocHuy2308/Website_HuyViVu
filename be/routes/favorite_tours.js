var express = require('express');
var router = express.Router();
var ctrlFavoriteTours = require('../controllers/ctrlFavoriteTours');
const { verifyToken } = require('../middleware/authToken');

// User routes (all protected)
router.get('/', verifyToken, ctrlFavoriteTours.getMyFavorites);
router.post('/add', verifyToken, ctrlFavoriteTours.addFavorite);
router.delete('/remove/:tourId', verifyToken, ctrlFavoriteTours.removeFavorite);
router.get('/check/:tourId', verifyToken, ctrlFavoriteTours.checkFavorite);

module.exports = router;
