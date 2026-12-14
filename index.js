require('dotenv').config();

const express = require('express');
const app = express();

const port = process.env.PORT || 3000;

app.get('/home', (req, res) => {
    res.send('Hello world');
});

app.get('/love', (req, res) => {
    res.send('<h1>Hello Vaishnavi, will you marry me?</h1>');
});

app.get('/youtube', (req, res) => {
    res.send('<a href="https://www.youtube.com/watch?v=7fjOw8ApZ1I&t=2225s" target="_blank">Click on this link</a>');
});

const server = app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});

server.on('error', (error) => {
    console.log('Server error:', error);
});