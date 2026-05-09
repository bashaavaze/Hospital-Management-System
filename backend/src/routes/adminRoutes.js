const express = require('express');
const router = express.Router();
const { getStats, getUsers, approveDoctor } = require('../controllers/adminController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.use(protect, authorize('admin'));

router.get('/stats', getStats);
router.get('/users', getUsers);
router.put('/users/:id/approve', approveDoctor);

module.exports = router;
