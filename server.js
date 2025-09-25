const express = require('express');
const app = express();
app.use(express.static('views'));

// index.html
app.get('/', (req, res) => {
    res.sendFile(__dirname + "/views/home.html");
    console.log("Home page accessed");
});

// about.html
app.get('/about', (req, res) => {
    res.sendFile(__dirname + "/views/about.html");
    console.log("About page accessed");
});

// menu.html
app.get('/menu', (req, res) => {
    res.sendFile(__dirname + "/views/menu.html");
    console.log("Menu page accessed");
});

// contact.html
app.get('/contact', (req, res) => {
    res.sendFile(__dirname + "/views/contact.html");
    console.log("Contact page accessed");
});


// start server
app.listen(3000, () => {
    console.log('Server is running on port http://localhost:3000/');
});