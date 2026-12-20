import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
      maxlength: [100, "Company name cannot exceed 100 characters"],
    },
    role: {
      type: String,
      required: [true, "Role title is required"],
      trim: true,
      maxlength: [100, "Role title cannot exceed 100 characters"],
    },
    status: {
      type: String,
      enum: ["Applied", "Screening", "Interview", "Offer", "Rejected"],
      default: "Applied",
    },
    jobType: {
      type: String,
      enum: ["Internship", "Full-Time", "Part-Time", "Contract"],
      default: "Internship",
    },
    location: {
      type: String,
      trim: true,
      default: "Remote",
    },
    jobUrl: {
      type: String,
      trim: true,
      default: "",
      validate: {
        validator: (v) => v === "" || /^https?:\/\/.+/.test(v),
        message: "Job URL must start with http:// or https://",
      },
    },
    appliedDate: {
      type: Date,
      default: Date.now,
    },
    followUpDate: {
      type: Date,
      default: null,
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [1000, "Notes cannot exceed 1000 characters"],
      default: "",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Application", applicationSchema);