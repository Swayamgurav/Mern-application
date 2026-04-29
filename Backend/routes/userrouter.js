const express = require('express');
const router = express.Router();
const usercontroller = require("../controllers/usercontroller");

router.post('/register', usercontroller.postRegister);  
router.post('/login', usercontroller.postLogin);
router.get('/logout', usercontroller.logout);

module.exports = router;