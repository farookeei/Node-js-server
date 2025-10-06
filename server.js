require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();



app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/todo_app';

 app.get('/health', (req, res) => res.json({ ok: true, time: new Date().toISOString() }));

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log(" MongoDB connected");
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error("Mongo connection error", err);
    process.exit(1);
  });

const errorHandler = require('./middleware/error_handler');
app.use(errorHandler);

const todoRoutes = require('./routes/todo_routes');
app.use('/todos', todoRoutes);

const authRoutes = require('./routes/auth_routes');
app.use('/auth', authRoutes);




