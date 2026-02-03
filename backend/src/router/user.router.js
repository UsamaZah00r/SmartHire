import express from "express";
import {login, logout, signIn,createProfile, getUserInfo, getAllUsers } from "../controller/user.controllers.js";
import { upload } from "../middleware/multar.js";
import { verifyToken } from "../middleware/auth.middleware.js";
const router = express.Router()

router.route("/signIn").post(signIn)
router.route("/login").post(login)
router.route("/logout").get(logout)
router.route("/createprofile").post(verifyToken,upload.fields([
    {name:"avatar", maxCount:1},
    {name:"resume", maxCount:1}
]),createProfile)
router.route("/profile").get(verifyToken,getUserInfo)
router.route("/all").get(verifyToken, getAllUsers);

export default router;