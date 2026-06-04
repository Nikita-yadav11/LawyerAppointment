const crypto = require('crypto');
const nodemailer = require('nodemailer');
const User = require('../models/User');
const logger = require('../config/logger');

exports.forgotPassword = async (req, res) => {
    const { email } = req.body;

    try {
        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ message: 'User not found' });

        // Generate token
        const token = crypto.randomBytes(20).toString('hex');

        user.resetPasswordToken = token;
        user.resetPasswordExpires = Date.now() + 3600000; // 1 hour
        await user.save();

        // Send email
        const transporter = nodemailer.createTransport({
            service: 'Gmail', // or another email service
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        const port = process.env.PORT || 5000;
        const resetURL = `http://localhost:${port}/pages/reset-password.html?token=${token}`;

        const mailOptions = {
            to: user.email,
            from: process.env.EMAIL_USER,
            subject: 'Password Reset Request',
            html: `
                <p>You requested a password reset for your account.</p>
                <p><a href="${resetURL}">Click here to reset your password</a></p>
                <p>This link will expire in 1 hour.</p>
            `
        };

        await transporter.sendMail(mailOptions);

        logger.info('Password reset email sent to: ' + email);
        res.status(200).json({ message: 'Password reset email sent' });
    } catch (err) {
        logger.error('Forgot password error: ' + err.message);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.resetPassword = async (req, res) => {
    const { token } = req.params;
    const { newPassword } = req.body;

    try {
        const user = await User.findOne({
            resetPasswordToken: token,
            resetPasswordExpires: { $gt: Date.now() }
        });

        if (!user) return res.status(400).json({ message: 'Token is invalid or expired' });

        // The pre-save hook in User model will hash the password
        user.password = newPassword;
        user.resetPasswordToken = undefined;
        user.resetPasswordExpires = undefined;

        await user.save();

        logger.info('Password reset successfully for user: ' + user.email);
        res.status(200).json({ message: 'Password has been reset successfully' });
    } catch (err) {
        logger.error('Reset password error: ' + err.message);
        res.status(500).json({ message: 'Server error' });
    }
};
