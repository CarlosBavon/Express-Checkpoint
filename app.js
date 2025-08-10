const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Set view engine (optional - using EJS in this example)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files (CSS)
app.use(express.static(path.join(__dirname, 'public')));

// Custom middleware to check working hours
app.use((req, res, next) => {
    const now = new Date();
    const day = now.getDay(); // 0 (Sunday) to 6 (Saturday)
    const hour = now.getHours();

    if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
        next(); // Continue to route handler
    } else {
        res.status(503).send('Our service is only available during working hours (Monday to Friday, 9am to 5pm)');
    }
});

// Routes
app.get('/', (req, res) => {
    res.render('home', { title: 'Home' });
});

app.get('/our-services', (req, res) => {
    res.render('services', { title: 'Our Services' });
});

app.get('/contact-us', (req, res) => {
    res.render('contact', { title: 'Contact Us' });
});

// Start server
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});