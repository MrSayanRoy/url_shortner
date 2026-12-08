const express = require('express');
const {handleUserSignUp,handleUserLogin} = require('../controllers/user');

const router = express.Router();

router.post('/',handleUserSignUp);
router.post('/login',handleUserSignUp);

module.exports = router;