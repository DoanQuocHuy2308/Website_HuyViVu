var express = require('express');
var router = express.Router();
var ctrlServiceBookings = require('../controllers/ctrlServiceBookings');
const { verifyToken, verifyTokenStaff } = require('../middleware/authToken');

// User routes
router.get('/my-bookings', verifyToken, ctrlServiceBookings.getMyBookings);
router.post('/book', verifyToken, ctrlServiceBookings.createBooking);
router.get('/:id', verifyToken, ctrlServiceBookings.getBookingById); // User can view own, Staff can view all

// Admin/Staff routes
router.get('/', verifyToken, verifyTokenStaff, ctrlServiceBookings.getAllBookings);
router.put('/update-status/:id', verifyToken, verifyTokenStaff, ctrlServiceBookings.updateBookingStatus);
router.delete('/delete/:id', verifyToken, verifyTokenStaff, ctrlServiceBookings.deleteBooking);

module.exports = router;

