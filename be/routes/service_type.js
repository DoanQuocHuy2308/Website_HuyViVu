var express = require('express');
var router = express.Router();
var ctrlServiceType = require('../controllers/ctrlServiceType');
const { verifyToken, verifyTokenStaff } = require('../middleware/authToken');

// Public routes
router.get('/', ctrlServiceType.getAllServiceTypes);
router.get('/:id', ctrlServiceType.getServiceTypeById);

// Admin/Staff routes
router.post('/add', verifyToken, verifyTokenStaff, ctrlServiceType.createServiceType);
router.put('/update/:id', verifyToken, verifyTokenStaff, ctrlServiceType.updateServiceType);
router.delete('/delete/:id', verifyToken, verifyTokenStaff, ctrlServiceType.deleteServiceType);

module.exports = router;
