import express from "express";
import {verifyToken} from "../middleware/auth.middleware.js"
import {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob,
  getMyJobs
} from "../controller/job.controllers.js";

const router = express.Router();
router.route("/").get(getAllJobs);
router.route("/my-jobs").get(verifyToken, getMyJobs);
router.route("/").post(verifyToken,createJob)

router.route("/:id").get(getJobById)
router.route("/:id").put(updateJob)
router.route("/:id").delete(deleteJob);

export default router;
