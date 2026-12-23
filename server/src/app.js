const express = require('express');
const cors = require('cors');
const bookings = require('./routes/bookings');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/bookings', bookings);
app.use(errorHandler);

module.exports = app;
