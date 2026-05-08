require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const routes = require('./routes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

app.get('/', (req, res) => {
  res.json({
    status: 'success',
    message: 'OpenJob API is running 🚀',
    version: '1.0.0',
  });
});

app.use(routes);

app.use((req, res) => {
  res.status(404).json({
    status: 'fail',
    message: `Route ${req.method} ${req.path} not found`,
  });
});

app.use(errorHandler);

const HOST = process.env.HOST || 'localhost';
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 OpenJob API server running at http://${HOST}:${PORT}`);
});
