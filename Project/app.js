const express = require('express');
const mongoose = require('mongoose');
const mocksRouter = require('./mocks.router');

const app = express();

app.use(express.json()); // Para parsear JSON
app.use('/api/mocks', mocksRouter);

// Conectar a MongoDB
mongoose.connect('mongodb://localhost:27017/tu_base_de_datos', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
mongoose.connection.once('open', () => {
  console.log
    