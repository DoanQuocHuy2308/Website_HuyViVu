var express = require('express');
var router = express.Router();
var ctrlTourSchedules = require('../controllers/ctrlTourSchedules');
const { verifyToken, verifyTokenStaff } = require('../middleware/authToken');

router.get('/:tourId',ctrlTourSchedules.getSchedules);
router.post('/add/:tourId', verifyToken, verifyTokenStaff, ctrlTourSchedules.createSchedule);
router.put('/update/:id', verifyToken, verifyTokenStaff, ctrlTourSchedules.updateSchedule);
router.delete('/delete/:id', verifyToken, verifyTokenStaff, ctrlTourSchedules.deleteSchedule);
router.delete('/delete-all/:tourId', verifyToken, verifyTokenStaff, ctrlTourSchedules.deleteAllSchedules);

module.exports = router;
