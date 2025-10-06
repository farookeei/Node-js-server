const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth_controller');

router.post('/register', authController.register);

router.post('/login', authController.login);

const auth = require('../middleware/auth');

router.get('/me', auth, authController.me);

module.exports = router;