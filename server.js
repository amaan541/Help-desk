require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');

// Models
const Ticket = require('./src/models/Ticket');
const Comment = require('./src/models/Comment');
const Timeline = require('./src/models/Timeline');

// Routes
const routes = require('./src/routes');

const app = express();


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(cors());
app.use(morgan('dev'));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// ====== View Routes ======
app.get('/', (req, res) => res.render('index'));
app.get('/tickets', (req, res) => res.render('tickets/index'));
app.get('/tickets/new', (req, res) => res.render('tickets/new'));

// ====== API Routes ======
app.use('/api', routes);

// ====== Database & Server ======
const PORT = process.env.PORT || 8000;
const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/helpdesk-mini';

mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('✅ Connected to MongoDB');
    app.listen(PORT, () => console.log(`🚀 Server listening on http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error('❌ Mongo connection error:', err);
    process.exit(1);
  });

module.exports = app;
