const express = require('express');
const app = express();
const port = 3000;


app.set('view engine', 'ejs');


app.use(express.static('public'));


app.use((req, res, next) => {
  const now = new Date();
  const day = now.getDay(); 
  const hour = now.getHours(); 

  const isWorkingDay = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 9 && hour < 17;

  if (isWorkingDay && isWorkingHour) {
    next();
  } else {
    res.send('<h1>Our site is only available Monday to Friday, from 9am to 5pm.</h1>');
  }
});


app.get('/', (req, res) => {
  res.render('home');
});

app.get('/services', (req, res) => {
  res.render('services');
});

app.get('/contact', (req, res) => {
  res.render('contact');
});


app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
