// index.js
// where your node app starts

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

// Let Express trust reverse proxies so req.ip / x-forwarded-for works
app.set('trust proxy', true);

// enable CORS so FCC can test your API remotely
app.use(cors({ optionsSuccessStatus: 200 }));

// static files
app.use(express.static('public'));

// root
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// sample endpoint (kept from template)
app.get('/api/hello', (req, res) => {
  res.json({ greeting: 'hello API' });
});

// === Your FCC Request Header Parser endpoint ===
app.get('/api/whoami', (req, res) => {
  // Get IP address (favor X-Forwarded-For for proxy hosts)
  const xff = req.headers['x-forwarded-for'];
  let ipaddress = '';
  if (xff) {
    // "client, proxy1, proxy2" -> take the first
    ipaddress = xff.split(',')[0].trim();
  } else {
    // fallback: Express-computed ip
    ipaddress = req.ip || req.connection?.remoteAddress || '';
  }

  const language = req.headers['accept-language'] || '';
  const software = req.headers['user-agent'] || '';

  res.json({ ipaddress, language, software });
});

// listen
const listener = app.listen(process.env.PORT || 3000, () => {
  console.log('Your app is listening on port ' + listener.address().port);
});
