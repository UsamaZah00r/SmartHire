import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    created_by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    qualification: {
      type: String,
      enum: ["Matric", "Intermediate", "Bachelors", "Masters"],
      required: true,
    },
    requirements: {
      type: [String],
      required: true,
    },
    location: {
      type: String,
      required: true,
    },

    employment_type: {
      type: String,
      enum: ["Full-time", "Part-time", "Internship", "Contract"],
      required: true,
    },

    salary: {
      type: {
        type: String,
        required: true,
        enum: ["range", "label"],
      },
      min: {
        type: Number,
      },
      max: {
        type: Number,
      },
      label: {
        type: String,
      },
    },

    experience: {
      min: {
        type: Number,
        default: 0,
      },
      max: {
        type: Number,
      },
    },

    apply_start_date: {
      type: Date,
      required: true,
    },

    expiry_date: {
      type: Date,
      required: true,
    },
  },
  { timestamps: true }
);

jobSchema.pre("save", function (next) {
  if (this.expiry_date <= this.apply_start_date) {
    return next(
      new Error("expiry date must be greater then job apply start date")
    );
  }
  next();
});

jobSchema.pre("save", function (next) {
  if (this.salary.type === "range") {
    if (this.salary.min == null || this.salary.max == null) {
      return next(new Error("add min and max both as these are required'"));
    }
  }

  if (this.salary.type === "label" && !this.salary.label) {
    return next(new Error("when type label, it wiil be required"));
  }

  next();
});

export const Job = mongoose.model("Job", jobSchema);
