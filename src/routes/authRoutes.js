import express from "express"
import {signup,login,getUser,updateUser,deleteUser,} from "../controllers/authController.js"
const router = express.Router()
router.post("/signup", signup)
router.post("/login", login)
router.get("/:id", getUser)
router.put("/:id", updateUser)
router.delete("/:id", deleteUser)
export default router