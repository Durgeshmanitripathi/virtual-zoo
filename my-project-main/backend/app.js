const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');
const animalsRoute = require('./routes/animals');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/animals', animalsRoute);

// test DB
sequelize.authenticate()
  .then(()=> console.log('DB connected'))
  .catch(err=> console.error('DB error', err));

module.exports = app;
