require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./config/db');

const app = express();
app.use(morgan('dev'));
app.use(cors());
app.use(bodyParser.json());

const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/detroitwashhub';

db.connect(MONGO_URI);

app.use('/api/techs', require('./routes/techs'));
app.use('/api/customers', require('./routes/customers'));
app.use('/api/bookings', require('./routes/bookings'));
app.use('/api/services', require('./routes/services'));

app.get('/', (req, res) => res.json({ ok: true, name: 'Detroit Wash Hub API' }));

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
