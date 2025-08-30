const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Serve the main HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API Routes for bot purchases (you can expand these)
app.post('/api/purchase', (req, res) => {
    const { botType, email } = req.body;
    
    // Here you would integrate with payment processing
    console.log(`Purchase request for ${botType} from ${email}`);
    
    res.json({ 
        success: true, 
        message: 'Purchase request received! Please join our Discord for payment details.',
        redirectUrl: 'https://discord.gg/YOUR_INVITE_CODE'
    });
});

// Contact form endpoint
app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;
    
    // Here you would handle contact form submissions
    console.log(`Contact from ${name} (${email}): ${message}`);
    
    res.json({ 
        success: true, 
        message: 'Message received! We will get back to you soon.'
    });
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// 404 handler
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Error handler
app.use((error, req, res, next) => {
    console.error('Server Error:', error);
    res.status(500).json({ 
        success: false, 
        message: 'Internal server error' 
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🎮 GameBot Studios website running on port ${PORT}`);
    console.log(`🚗 FiveM & Roblox RP bot services available`);
    console.log(`🌐 Visit: http://localhost:${PORT}`);
});

module.exports = app;