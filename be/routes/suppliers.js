var express = require('express');
var router = express.Router();
var ctrlSuppliers = require('../controllers/ctrlSuppliers');
const { verifyToken, verifyTokenStaff } = require('../middleware/authToken');

// Public routes
router.get('/', ctrlSuppliers.getAllSuppliers);
router.get('/:id', ctrlSuppliers.getSupplierById);

// Admin/Staff routes
router.post('/add', verifyToken, verifyTokenStaff, ctrlSuppliers.createSupplier);
router.put('/update/:id', verifyToken, verifyTokenStaff, ctrlSuppliers.updateSupplier);
router.delete('/delete/:id', verifyToken, verifyTokenStaff, ctrlSuppliers.deleteSupplier);

module.exports = router;
