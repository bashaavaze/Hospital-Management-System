const expressAsyncHandler = require('express-async-handler');
const User = require('../models/User');
const Appointment = require('../models/Appointment');
const MedicalRecord = require('../models/MedicalRecord');

// @desc    Get system statistics
// @route   GET /api/admin/stats
// @access  Private (Admin only)
const getStats = expressAsyncHandler(async (req, res) => {
    const patientCount = await User.countDocuments({ role: 'patient' });
    const doctorCount = await User.countDocuments({ role: 'doctor' });
    const appointmentCount = await Appointment.countDocuments();
    const recordCount = await MedicalRecord.countDocuments();

    res.json({
        patients: patientCount,
        doctors: doctorCount,
        appointments: appointmentCount,
        records: recordCount,
    });
});

// @desc    Get all users (filter by role)
// @route   GET /api/admin/users
// @access  Private (Admin only)
const getUsers = expressAsyncHandler(async (req, res) => {
    const { role } = req.query;
    const filter = role ? { role } : {};

    const users = await User.find(filter).select('-password').sort({ createdAt: -1 });
    res.json(users);
});

// @desc    Approve a doctor
// @route   PUT /api/admin/users/:id/approve
// @access  Private (Admin only)
const approveDoctor = expressAsyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id);

    if (!user) {
        res.status(404);
        throw new Error('User not found');
    }

    if (user.role !== 'doctor') {
        res.status(400);
        throw new Error('Only doctors can be approved');
    }

    user.isApproved = true;
    const updatedUser = await user.save();

    res.json({ message: 'Doctor approved successfully', user: updatedUser });
});

module.exports = { getStats, getUsers, approveDoctor };
