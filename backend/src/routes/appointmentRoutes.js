const express = require('express');
const router = express.Router();
const { bookAppointment, getAppointments, updateAppointmentStatus } = require('../controllers/appointmentController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.route('/')
    .post(protect, authorize('patient'), bookAppointment)
    .get(protect, getAppointments);

router.route('/:id/status')
    .put(protect, authorize('doctor', 'admin'), updateAppointmentStatus);

module.exports = router;
