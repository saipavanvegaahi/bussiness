const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');

router.post('/register', register); // host or org
router.post('/login', login);

module.exports = router;
