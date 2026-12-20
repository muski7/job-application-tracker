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
        validator: (v) => {
          if (v === "") return true;
          try {
            const parsed = new URL(v);
            return (
              (parsed.protocol === "http:" || parsed.protocol === "https:") &&
              Boolean(parsed.hostname)
            );
          } catch {
            return false;
          }
        },
        message: "Job URL must be a valid http:// or https:// URL",
      },
    },
    appliedDate: {
      type: Date,
      default: Date.now,
    },
    followUpDate: {
      type: Date,
      default: null,
      validate: {
        validator: function (v) {
          if (!v) return true;
          const applied =
            typeof this.getUpdate === "function"
              ? this.getUpdate().appliedDate || this.getUpdate().$set?.appliedDate
              : this.appliedDate;
          if (!applied) return true;
          return v >= new Date(applied);
        },
        message: "Follow-up date cannot be before applied date",
      },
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

// Indexes for faster filtering, searching, and sorting
applicationSchema.index({ status: 1 });
applicationSchema.index({ company: 1 });
applicationSchema.index({ role: 1 });
applicationSchema.index({ createdAt: -1 });

export default mongoose.model("Application", applicationSchema);