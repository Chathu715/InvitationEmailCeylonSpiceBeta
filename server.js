const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Email configuration
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'chathuradi02@gmail.com',
        pass: 'sikz denc umzp bzqw'
    }
});

// Read email template
const getEmailTemplate = () => {
    return fs.readFileSync(path.join(__dirname, 'email-template.html'), 'utf8');
};

// Send invitation endpoint
app.post('/send-invitation', async (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({ success: false, message: 'Email is required' });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ success: false, message: 'Invalid email format' });
    }

    try {
        const htmlTemplate = getEmailTemplate();

        const mailOptions = {
            from: '"E-Ceylon Spice Team" <chathuradi02@gmail.com>',
            to: email,
            subject: '🌶️ You\'re Invited to E-Ceylon Spice Closed Beta Test!',
            html: htmlTemplate
        };

        await transporter.sendMail(mailOptions);

        res.json({
            success: true,
            message: 'Invitation sent successfully!'
        });
    } catch (error) {
        console.error('Error sending email:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to send invitation. Please try again.'
        });
    }
});

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});

app.listen(PORT, () => {
    console.log(`🚀 E-Ceylon Spice Invitation Server running on http://localhost:${PORT}`);
});
