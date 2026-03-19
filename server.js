const express = require('express');
const path = require('path');
const app = express();

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.post('/greet', (req, res) => {
    const name = req.body.userName; // Take in user's name
    res.redirect(`/hello?name=${encodeURIComponent(name)}`); // Redirect with GET
});

app.get('/hello', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'hello.html'));
});

app.listen(3000, () => console.log('Server: http://localhost:3000'));