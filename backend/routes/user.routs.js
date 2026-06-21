const express= require("express");

const router = express.Router();

const{
    createUser,
    getUsers,
    getUserById,
    updateUser,
    deleteUser,
}= require("../controllers/user.controller");

router.post("/",createUser);

router.get("/",getUsers);

router.get("/:id",getUserById);

router.get("/:id",updateUser);

router.get("/:id",deleteUser);

module.exports=router;