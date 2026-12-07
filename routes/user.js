const express = require('express');
const {handleUserSignUp} = require('../controllers/user');
console.log(handleUserSignUp);
const router = express.Router();
router.post('/',handleUserSignUp);
router.post('/login',handleUserSignUp);
module.exports = router;