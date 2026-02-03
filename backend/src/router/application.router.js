import express from "express";
import { verifyToken } from "../middleware/auth.middleware.js";
import {applyApplication,getAppliactionData,getUserJob, getAllApplications, updateApplicationStatus, deleteApplication} from "../controller/application.controllers.js"
const router = express.Router();

router.route("/all").get(verifyToken, getAllApplications);
router.route("/:id/apply").post(verifyToken, applyApplication);
router.route("/:id").get(verifyToken, getAppliactionData);
router.route("/:id").delete(verifyToken, deleteApplication);
router.route("/profile/job").get(verifyToken, getUserJob);
router.route("/status/:id").put(verifyToken, updateApplicationStatus);






export default router