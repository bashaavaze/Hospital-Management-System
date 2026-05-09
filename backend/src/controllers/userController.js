const expressAsyncHandler = require('express-async-handler');
const User = require('../models/User');

// @desc    Get all approved doctors
// @route   GET /api/users/doctors
// @access  Public
const getDoctors = expressAsyncHandler(async (req, res) => {
    const doctors = await User.find({ role: 'doctor', isApproved: true }).select('-password');
    res.json(doctors);
});

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateUserProfile = expressAsyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id);

    if (user) {
        user.name = req.body.name || user.name;
        user.phone = req.body.phone || user.phone;
        user.address = req.body.address || user.address;

        if (req.body.password) {
            user.password = req.body.password;
        }

        const updatedUser = await user.save();

        res.json({
            _id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
            role: updatedUser.role,
        });
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});

module.exports = { getDoctors, updateUserProfile };
