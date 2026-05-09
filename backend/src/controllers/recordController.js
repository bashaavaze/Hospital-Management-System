const expressAsyncHandler = require('express-async-handler');
const MedicalRecord = require('../models/MedicalRecord');

// @desc    Add a medical record
// @route   POST /api/records
// @access  Private (Doctor only)
const addMedicalRecord = expressAsyncHandler(async (req, res) => {
    const { patientId, appointmentId, diagnosis, prescription, notes } = req.body;

    const record = await MedicalRecord.create({
        patientId,
        doctorId: req.user._id,
        appointmentId,
        diagnosis,
        prescription,
        notes,
    });

    res.status(201).json(record);
});

// @desc    Get patient medical records
// @route   GET /api/records/patient/:patientId
// @access  Private (Doctor or the specific Patient)
const getPatientRecords = expressAsyncHandler(async (req, res) => {
    const { patientId } = req.params;

    // Verify access: Doctor can view any, Patient can only view their own
    if (req.user.role === 'patient' && req.user._id.toString() !== patientId) {
        res.status(403);
        throw new Error('Not authorized to view these records');
    }

    const records = await MedicalRecord.find({ patientId })
        .populate('doctorId', 'name specialization')
        .populate('appointmentId', 'date timeSlot')
        .sort({ createdAt: -1 });

    res.json(records);
});

module.exports = { addMedicalRecord, getPatientRecords };
