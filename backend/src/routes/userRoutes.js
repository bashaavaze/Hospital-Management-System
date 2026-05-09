const express = require('express');
const router = express.Router();
const { getDoctors, updateUserProfile } = require('../controllers/userController');
const { protect } = require('../middlewares/authMiddleware');

router.get('/doctors', getDoctors);
router.put('/profile', protect, updateUserProfile);

module.exports = router;
