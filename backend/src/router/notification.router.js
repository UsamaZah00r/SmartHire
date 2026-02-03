import express from "express";
import { getNotifications, markAsRead } from "../controller/notification.controllers.js";
import { verifyToken } from "../middleware/auth.middleware.js";

const router = express.Router();


router.get("/", verifyToken, getNotifications);


router.patch("/:id/read", verifyToken, markAsRead);

export default router;
