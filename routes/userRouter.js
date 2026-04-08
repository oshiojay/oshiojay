const router = require('express').Router();
const { createUser, login,getUsers,getAllverified} = require('../controller/userController');


 router.post('/user', createUser);
 router.get("/user/student",getAllverified)

router.post("/users",login)
   router.get("/user/:id",getUsers)

 module.exports = router   