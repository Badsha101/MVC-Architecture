const express = require("express");
const router = express.Router();

const {getUsers, saveUser} = require("../controllers/userController");



router.get("/users", getUsers);

router.post("/users", saveUser);



router.use((req, res, next)=>{
    res.status(404).json({
        message: "Resource not found"
    })
})

module.exports = router;