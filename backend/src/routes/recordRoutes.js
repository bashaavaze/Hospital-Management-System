const express = require('express');
const router = express.Router();
const { addMedicalRecord, getPatientRecords } = require('../controllers/recordController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.post('/', protect, authorize('doctor'), addMedicalRecord);
router.get('/patient/:patientId', protect, getPatientRecords);

module.exports = router;
