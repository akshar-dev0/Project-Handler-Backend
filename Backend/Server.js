const express = require('express');

const app = express();

app.use(express.json());
require('dotenv').config();
const PORT = process.env.PORT || 5000;
const connectDB = require('./config/db');
const healthRoutes = require('./routes/health.routes');

app.use('/api/health', healthRoutes);

connectDB();

app.get('/', (req, res) => {
  res.send('Server Running...');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
