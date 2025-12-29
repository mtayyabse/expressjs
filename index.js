const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('<h1> Welcome to Home Page</h1>');
});

app.get('/about', (req, res) => {
  res.send('<h1> Welcome to About Page</h1>');
});

app.get('/gallery', (req, res) => {
  res.send('<h1> Welcome to Gallery Page</h1>');
});

app.get('/contact', (req, res) => {
  res.send('<h1> Welcome to Contact Page</h1>');
});

app.get('/gallery/frames', (req, res) => {
  res.send('<h1> Welcome to Frames Page</h1>');
});

app.get('/user/:userid-:bookid', (req, res) => {
  res.send(req.params.bookid);
});

app.listen(3000, () => {
  console.log('sever connected to port 3000');
});
