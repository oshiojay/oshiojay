const router = require('express').Router();
const {createSubject} = require('../controller/subjectController');


 router.get('/user/subject', require("../middleWare/auth").auth, createSubject);

 module.exports = router