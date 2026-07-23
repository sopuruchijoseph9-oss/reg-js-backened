const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Configure Nodemailer Transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'sopuruchijoseph9@gmail.com',
    pass: 'dwly sfjb gfqi vmsr' // Replace with your generated Google App Password
  }
});

// Root Route
app.get('/', (req, res) => {
  res.send('Reg JS Concepts Backend API is online!');
});

// Contact Endpoint with Email Notification
app.post('/api/contact', async (req, res) => {
  const { name, email, service, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: 'Please complete all required fields.' });
  }

  // Email format sent to YOU
  const mailOptions = {
    from: email,
    to: 'sopuruchijoseph9@gmail.com',
    subject: `New Inquiry from ${name} (${service || 'General Inquiry'})`,
    html: `
      <h2>New Client Message - Reg JS Concepts</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Requested Service:</strong> ${service || 'General Inquiry'}</p>
      <p><strong>Message:</strong></p>
      <blockquote style="background: #f1f5f9; padding: 1rem; border-left: 4px solid #3b82f6;">
        ${message}
      </blockquote>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`Email successfully delivered for ${name}`);
    res.status(200).json({
      success: true,
      message: 'Thank you! Your message has been sent directly to Reg JS Concepts.'
    });
  } catch (error) {
    console.error('Email error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to send email message. Please try WhatsApp or call us directly.'
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});