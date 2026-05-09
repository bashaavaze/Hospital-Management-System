const expressAsyncHandler = require('express-async-handler');
const Appointment = require('../models/Appointment');

// @desc    Book a new appointment
// @route   POST /api/appointments
// @access  Private (Patient only)
const bookAppointment = expressAsyncHandler(async (req, res) => {
    const { doctorId, date, timeSlot, reason } = req.body;

    // Check for double booking
    const existingAppointment = await Appointment.findOne({
        doctorId,
        date,
        timeSlot,
        status: { $in: ['pending', 'confirmed'] }
    });

    if (existingAppointment) {
        res.status(400);
        throw new Error('This time slot is already booked for the selected doctor');
    }

    const appointment = await Appointment.create({
        patientId: req.user._id,
        doctorId,
        date,
        timeSlot,
        reason,
    });

    res.status(201).json(appointment);
});

// @desc    Get user appointments (Patient or Doctor)
// @route   GET /api/appointments
// @access  Private
const getAppointments = expressAsyncHandler(async (req, res) => {
    let appointments;

    if (req.user.role === 'patient') {
        appointments = await Appointment.find({ patientId: req.user._id })
            .populate('doctorId', 'name specialization')
            .sort({ date: 1 });
    } else if (req.user.role === 'doctor') {
        appointments = await Appointment.find({ doctorId: req.user._id })
            .populate('patientId', 'name phone gender')
            .sort({ date: 1 });
    } else {
        appointments = await Appointment.find({})
            .populate('doctorId', 'name')
            .populate('patientId', 'name');
    }

    res.json(appointments);
});

// @desc    Update appointment status
// @route   PUT /api/appointments/:id/status
// @access  Private (Doctor or Admin)
const updateAppointmentStatus = expressAsyncHandler(async (req, res) => {
    const { status } = req.body;

    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
        res.status(404);
        throw new Error('Appointment not found');
    }

    // Verify ownership
    if (req.user.role === 'doctor' && appointment.doctorId.toString() !== req.user._id.toString()) {
        res.status(403);
        throw new Error('Not authorized to update this appointment');
    }

    appointment.status = status;
    const updatedAppointment = await appointment.save();

    res.json(updatedAppointment);
});

module.exports = { bookAppointment, getAppointments, updateAppointmentStatus };
