const { signup, login } = require('../controller/authController');
const { SignupValidation, loginValidation } = require('../middleware/validation');

const router = require('express').Router(); // () lagana zaroori hai


router.post('/login', loginValidation, login);
router.post('/signup', SignupValidation, signup);

module.exports = router;
