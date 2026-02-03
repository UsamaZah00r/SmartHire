import { Job } from "../model/jobs.model.js";

export const createJob = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      qualification,
      requirements,
      location,
      employment_type,
      salary,
      experience,
      apply_start_date,
      expiry_date,
    } = req.body;

    if (
      !title ||
      !description ||
      !category ||
      !qualification ||
      !location ||
      !employment_type ||
      !salary ||
      !experience ||
      !apply_start_date ||
      !expiry_date
    ) {
      return res.status(400).json({ msg: "Please fill all required fields" });
    }

    if (salary.type === "range") {
      if (salary.min == null || salary.max == null) {
        return res.status(400).json({
          msg: "Salary range must include min and max values",
        });
      }
    }

    if (salary.type === "label") {
      if (!salary.label) {
        return res.status(400).json({
          msg: "Salary label is required when salary type is 'label'",
        });
      }
    }

    if (experience.min == null) {
      return res.status(400).json({
        msg: "Experience.min is required (in months)",
      });
    }

    const job = await Job.create({
      title,
      created_by: req.user.id,
      description,
      category,
      qualification,
      requirements,
      location,
      employment_type,
      salary,
      experience,
      apply_start_date,
      expiry_date,
    });

    res.status(201).json({ msg: "New Job Created!", job });
  } catch (error) {
    console.error("Error creating job:", error);
    res.status(500).json({ msg: "Server Error" });
  }
};

export const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.status(200).json(jobs);
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Server Error" });
  }
};

export const getJobById = async (req, res) => {
  const { id } = req.params;
  try {
    const job = await Job.findById(id);
    if (!job) return res.status(404).json({ msg: "Job not found" });

    res.status(200).json(job);
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Server Error" });
  }
};

export const updateJob = async (req, res) => {
  const { id } = req.params;

  try {
    const updatedJob = await Job.findByIdAndUpdate(
      id,
      { ...req.body },
      { new: true, runValidators: true }
    );

    if (!updatedJob) return res.status(404).json({ msg: "Job not found" });

    res.status(200).json({ msg: "Job Updated Successfully!", job: updatedJob });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Server Error" });
  }
};

export const deleteJob = async (req, res) => {
  const { id } = req.params;
  try {
    const deleted = await Job.findByIdAndDelete(id);

    if (!deleted) return res.status(404).json({ msg: "Job not found" });

    res.status(200).json({ msg: "Job Deleted Successfully!" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Server Error" });
  }
};


export const getMyJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ created_by: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json(jobs);
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Server Error" });
  }
};
