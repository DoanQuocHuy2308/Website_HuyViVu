var express = require('express');
var router = express.Router();
var ctrlGuides = require('../controllers/ctrlGuides');
const { verifyToken, verifyTokenStaff } = require('../middleware/authToken');

router.get('/', ctrlGuides.getAllGuides);
router.get('/:id', ctrlGuides.getGuide);

router.post('/add', verifyToken, verifyTokenStaff, ctrlGuides.createGuide);
router.put('/update/:id', verifyToken, verifyTokenStaff, ctrlGuides.updateGuide);
router.delete('/delete/:id', verifyToken, verifyTokenStaff, ctrlGuides.deleteGuide);

module.exports = router;
