const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Add to waitlist
app.post('/api/waitlist', (req, res) => {
    const { name, email } = req.body;

    // Validation
    if (!name || !email) {
        return res.status(400).json({
            success: false,
            message: 'Name and email are required'
        });
    }

    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid email format'
        });
    }

    try {
        const stmt = db.prepare('INSERT INTO waitlist (name, email) VALUES (?, ?)');
        stmt.run(name.trim(), email.toLowerCase().trim());

        res.status(201).json({
            success: true,
            message: 'Successfully added to waitlist!'
        });
    } catch (error) {
        // Handle duplicate email
        if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
            return res.status(409).json({
                success: false,
                message: 'This email is already on the waitlist'
            });
        }

        console.error('Database error:', error);
        res.status(500).json({
            success: false,
            message: 'Something went wrong. Please try again.'
        });
    }
});

// Get all waitlist entries (admin endpoint)
app.get('/api/waitlist', (req, res) => {
    try {
        const entries = db.prepare('SELECT id, name, email, created_at FROM waitlist ORDER BY created_at DESC').all();
        res.json({
            success: true,
            count: entries.length,
            entries
        });
    } catch (error) {
        console.error('Database error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch waitlist'
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Urim Backend running on http://localhost:${PORT}`);
    console.log(`📋 Waitlist API: http://localhost:${PORT}/api/waitlist`);
});
