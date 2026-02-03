import { User } from "../model/user.model.js";
import { Application } from "../model/application.model.js";
import { Job } from "../model/jobs.model.js";
import { sendNotification } from "../app.js";
import { createNotification } from "../controller/notification.controllers.js";

export const applyApplication = async (req, res) => {
  const jobId = req.params.id;

  try {
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found!",
      });
    }

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found!",
      });
    }

    const currentDate = new Date();
    const applyStartDate = new Date(job.apply_start_date);
    const expiryDate = new Date(job.expiry_date);

    if (currentDate < applyStartDate) {
      return res.status(400).json({
        success: false,
        message: `Applications for this job will open on ${applyStartDate.toLocaleDateString()}`,
        applicationStatus: "not_started",
      });
    }

    if (currentDate > expiryDate) {
      return res.status(400).json({
        success: false,
        message: "Application period for this job has ended",
        applicationStatus: "expired",
      });
    }

    const existingApplication = await Application.findOne({
      candidate: req.user.id,
      job: jobId,
    });

    if (existingApplication) {
      return res.status(400).json({
        success: false,
        message: "You have already applied to this job!",
        hasApplied: true,
        applicationStatus: "already_applied",
      });
    }

    const application = await Application.create({
      candidate: user._id,
      job: job._id,
    });

    if (!application) {
      return res.status(400).json({
        success: false,
        message: "Application not created!",
      });
    }

    try {
      await createNotification(
        job.created_by,
        "application",
        "New Job Application",
        `${user.name} applied for your job: ${job.title}`,
        application._id
      );

      sendNotification(job.created_by, {
        title: "New Job Application",
        message: `${user.name} applied for your job: ${job.title}`,
        type: "application",
        relatedId: application._id,
      });
    } catch (notifError) {
      console.error("Notification error:", notifError);
    }

    res.status(201).json({
      success: true,
      message: "Application submitted successfully!",
      hasApplied: false,
      applicationStatus: "success",
      application: application,
    });
  } catch (error) {
    console.log("Application error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while applying",
    });
  }
};

export const getAppliactionData = async (req, res) => {
  const jobId = req.params.id;
  const recruiterId = req.user.id;

  try {
    const job = await Job.findOne({
      _id: jobId,
      created_by: recruiterId,
    });

    if (!job) {
      return res.status(404).json({
        success: false,
        message:
          "Job not found or you don't have permission to view applicants for this job",
      });
    }

    const applications = await Application.find({ job: jobId })
      .populate({
        path: "candidate",
        populate: { path: "profile", model: "Profile" },
      })
      .populate("job")
      .sort({ createdAt: -1 });

    const responseData = {
      success: true,
      message: `Found ${applications.length} applicants for this job`,
      data: {
        job: job,
        totalApplicants: applications.length,
        applicants: applications.map((application) => ({
          application: application,

          candidate: application.candidate,

          job: application.job,

          appliedDate: application.createdAt,
          daysSinceApplied: Math.floor(
            (new Date() - application.createdAt) / (1000 * 60 * 60 * 24)
          ),
        })),
      },
    };

    res.status(200).json(responseData);
  } catch (error) {
    console.error("Error fetching applicants:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching applicants",
      error: error.message,
    });
  }
};

export const getUserJob = async (req, res) => {
  try {
    const job = await Application.find({ candidate: req.user.id })
      .populate(
        "job",
        "title company location salary_range employment_type requirements"
      )
      .sort({ appliedAt: -1 });
    if (!job) {
      return res.status(404).json({ msg: "no job found that user apply to!" });
    }
    res.status(200).json({ job });
  } catch (error) {
    console.log(error);
  }
};

export const getAllApplications = async (req, res) => {
  try {
    const userJobs = await Job.find({ created_by: req.user.id });
    const jobIds = userJobs.map((job) => job._id);

    const apps = await Application.find({ job: { $in: jobIds } })
      .populate({
        path: "candidate",
        populate: { path: "profile", model: "Profile" },
      })
      .populate("job")
      .sort({ createdAt: -1 });

    const validApps = apps.filter((app) => app.job !== null);

    res.status(200).json({
      success: true,
      total: validApps.length,
      data: validApps,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Server error" });
  }
};

export const updateApplicationStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    const application = await Application.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    )
      .populate("candidate")
      .populate("job");

    if (application) {
      try {
        await createNotification(
          application.candidate._id,
          "status_change",
          "Application Status Updated",
          `Your application for ${application.job.title} has been ${status}`,
          application._id
        );

        sendNotification(application.candidate._id, {
          title: "Application Status Updated",
          message: `Your application for ${application.job.title} has been ${status}`,
          type: "status_change",
          relatedId: application._id,
        });
      } catch (notifError) {
        console.error("Status notification error:", notifError);
      }
    }

    res.status(200).json({
      message: "Status updated",
      data: application,
    });
  } catch (err) {
    res.status(500).json({ message: "Error updating status", error: err });
  }
};

export const deleteApplication = async (req, res) => {
  const { id } = req.params;

  try {
    await Application.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Application deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Delete failed",
      error: err.message,
    });
  }
};
