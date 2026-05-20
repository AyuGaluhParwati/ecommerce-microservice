require('dotenv').config({ path: __dirname + '/../.env' });

const express = require('express');
const app = express();

const userRoutes = require('./routes/userRoutes');

// Logger
app.use((req, res, next) => {
  console.log(`[USER SERVICE] ${req.method} ${req.url}`);
  next();
});

app.use(express.json());

// ✅ FIX UTAMA DI SINI
app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
  res.send('User Service API');
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`User Service running on port ${PORT}`);
});