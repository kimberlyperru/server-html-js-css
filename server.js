const express = require('express');
const app = express();

app.get('/home', (req, res) => {
    res.sendFile(__dirname + "/views/home.html");
    console.log("Home page accessed");
});