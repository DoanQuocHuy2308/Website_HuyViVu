var express = require('express');
var router = express.Router();
var ctrlServices = require('../controllers/ctrlServices');
const { verifyToken, verifyTokenStaff } = require('../middleware/authToken');
const { upload } = require('../middleware/upload');

// Public routes
router.get('/', ctrlServices.getAllServices);
router.get('/:id', ctrlServices.getServiceById);

// Admin/Staff routes
router.post('/add', verifyToken, verifyTokenStaff, upload.array('images', 10), ctrlServices.createService);
router.put('/update/:id', verifyToken, verifyTokenStaff, upload.array('images', 10), ctrlServices.updateService);
router.delete('/delete/:id', verifyToken, verifyTokenStaff, ctrlServices.deleteService);

module.exports = router;
