const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const Project = require('../models/Project');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files and configure EJS
const path = require('path');
app.use(express.static(path.join(__dirname, '../public')));
app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../views'));

// MongoDB Connection (Handling Serverless environments like Vercel)
let cachedDb = null;
async function connectToDatabase() {
    if (cachedDb) {
        return cachedDb;
    }
    
    // Fallback URI for local testing if .env is missing.
    // Replace this with your actual MongoDB Atlas URI in production.
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio';
    
    try {
        const db = await mongoose.connect(uri, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        cachedDb = db;
        console.log('Connected to MongoDB');
        return db;
    } catch (err) {
        console.error('Failed to connect to MongoDB', err);
        return null;
    }
}

// API Routes

// Root endpoint just to check if the API is running
app.get('/api', (req, res) => {
    res.json({ message: 'Welcome to the Portfolio API!' });
});

// Serve the main portfolio page
app.get('/', async (req, res) => {
    await connectToDatabase();
    
    try {
        let projects = [];
        try {
            projects = await Project.find().sort({ createdAt: -1 });
        } catch(e) {
            console.log("DB Error or Not setup, returning mock data");
        }

        if (projects.length === 0) {
            // Mock Data Fallback
            projects = [
                {
                    _id: '1',
                    title: 'E-commerce Platform',
                    description: 'A full-stack e-commerce solution with React, Node.js, and Stripe integration.',
                    imageUrl: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=600&auto=format&fit=crop&q=60',
                    technologies: ['React', 'Node.js', 'MongoDB'],
                    liveUrl: '#',
                    githubUrl: '#'
                },
                {
                    _id: '2',
                    title: 'Task Management Dashboard',
                    description: 'A sleek, premium task manager with drag-and-drop functionality and real-time updates.',
                    imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&auto=format&fit=crop&q=60',
                    technologies: ['Vue.js', 'Express', 'PostgreSQL'],
                    liveUrl: '#',
                    githubUrl: '#'
                },
                {
                    _id: '3',
                    title: 'Weather App',
                    description: 'Dynamic weather application fetching real-time data with premium glassmorphism UI.',
                    imageUrl: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?w=600&auto=format&fit=crop&q=60',
                    technologies: ['Vanilla JS', 'OpenWeather API', 'CSS3'],
                    liveUrl: '#',
                    githubUrl: '#'
                }
            ];
        }
        res.render('index', { projects });
    } catch (err) {
        res.status(500).send('Error loading portfolio: ' + err.message);
    }
});

// Handle contact form submission
app.post('/api/contact', (req, res) => {
    // Just a placeholder to redirect back to home
    res.redirect('/?message=sent#contact');
});

// Export the Express API
module.exports = app;

// Listen on a port if running locally (not strictly needed for Vercel, but good for local dev)
if (require.main === module) {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}
