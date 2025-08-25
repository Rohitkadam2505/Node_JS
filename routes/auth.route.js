const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');

router.post('/register', authController.register);
router.post('/login', authController.login); // this is new comment 
router.post('/verify-otp', authController.verifyOtp); // this is new comment 


module.exports = router;
