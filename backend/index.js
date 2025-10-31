require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 3001;
const { sequelize } = require('./models');
const usersRouter = require('./routes/users');

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the backend API!' });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/users', usersRouter);

sequelize.authenticate()
  .then(() => {
    console.log('Database connection established successfully.');
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  })
  .catch(err => {
    console.error('Unable to connect to the database:', err);
  });
