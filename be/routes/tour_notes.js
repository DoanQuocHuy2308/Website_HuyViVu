var express = require('express');
var router = express.Router();
var ctrlTourNotes = require('../controllers/ctrlTourNotes');
const { verifyToken, verifyTokenStaff } = require('../middleware/authToken');

router.get('/:tourId', ctrlTourNotes.getNotes);
router.post('/add/:tourId', verifyToken, verifyTokenStaff, ctrlTourNotes.createNote);
router.put('/update/:id', verifyToken, verifyTokenStaff, ctrlTourNotes.updateNote);
router.delete('/delete/:id', verifyToken, verifyTokenStaff, ctrlTourNotes.deleteNote);
router.delete('/delete-all/:tourId', verifyToken, verifyTokenStaff, ctrlTourNotes.deleteAllNotes);

module.exports = router;
