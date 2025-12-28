var express = require('express');
var router = express.Router();
var ctrlContacts = require('../controllers/ctrlContacts');
const { verifyToken, verifyTokenStaff } = require('../middleware/authToken');

// Public
router.post('/add', ctrlContacts.createContact);

// Admin/Staff - Restrict all other operations
router.get('/', verifyToken, verifyTokenStaff, ctrlContacts.getAllContacts);
router.get('/:id', verifyToken, verifyTokenStaff, ctrlContacts.getContactById);
router.put('/update-status/:id', verifyToken, verifyTokenStaff, ctrlContacts.updateContactStatus);
router.delete('/delete/:id', verifyToken, verifyTokenStaff, ctrlContacts.deleteContact);

module.exports = router;
