const express = require("express");

const app = express();
const PORT = 3000;

// Test Route
app.get("/test", (req, res) => {
    res.send("<p>Success!</p>");
});

// Home Route
app.get("/", (req, res) => {
    res.sendFile(__dirname + '/views/index.html')
});
console.log(__dirname)

// About Route
app.get("/about", (req, res) => {
    res.send("Hi! My name is Aysha. I am a student learning Node.js and Express.");
});
app.use(express.static('public'));
// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

