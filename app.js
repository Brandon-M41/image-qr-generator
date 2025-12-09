const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Set Pug as the view engine
app.set('view engine', 'pug');
app.set('views', './views');

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// Root route
app.get('/', (req, res) => {
  res.render('index'); // We'll create a Pug home page
});

// Image generator routes
app.get('/generate-image', (req, res) => {
  res.render('generate-image', { imageUrl: null });
});

app.post('/generate-image', (req, res) => {
  const { width, height, blur, grayscale } = req.body;

  let url = `https://picsum.photos/${width}/${height}`;
  let params = [];

  if (grayscale === 'on') params.push('grayscale');
  if (blur) params.push(`blur=${blur}`);

  if (params.length > 0) url += '?' + params.join('&');

  res.render('generate-image', { imageUrl: url });
});

// QR code generator routes
app.get('/generate-qr-code', (req, res) => {
  res.render('generate-qr-code', { qrUrl: null });
});

app.post('/generate-qr-code', (req, res) => {
  const { width, height, value } = req.body;
  const url = `https://image-charts.com/chart?chs=${width}x${height}&cht=qr&chl=${encodeURIComponent(value)}`;
  res.render('generate-qr-code', { qrUrl: url });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
