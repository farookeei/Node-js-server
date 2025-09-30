const express = require('express');
const router = express.Router();
const Todo = require('../models/Todo');

router.post('/', async (req, res, next) => {
  try {
    const { title, owner } = req.body;
    const todo = await Todo.create({ title, owner });
    res.status(201).json(todo);
  } catch (err) { next(err); }
});

router.get('/', async (req, res, next) => {
  try {
    const { owner, completed } = req.query;
    const q = {};
    if (owner) q.owner = owner;
    if (completed !== undefined) q.completed = completed === 'true';
    const todos = await Todo.find(q).sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) { next(err); }
});

module.exports = router;
