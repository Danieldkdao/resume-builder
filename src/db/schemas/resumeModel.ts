import {
  Education,
  Experience,
  PersonalInfo,
  Project,
  type Resume,
} from "@/lib/types";
import { accentColors, templates } from "@/lib/utils";
import mongoose, { Document, Schema, Model } from "mongoose";

type ResumeSchemaType = Resume & Document;

const PersonalInfoSchema = new Schema<PersonalInfo>(
  {
    fullName: { type: String },
    email: { type: String },
    phone: { type: String },
    location: { type: String },
    linkedin: { type: String },
    website: { type: String },
    profession: { type: String },
    image: { type: String },
  },
  { _id: false }
);

const ExperienceSchema = new Schema<Experience>({
  company: { type: String },
  position: { type: String },
  startDate: { type: String },
  endDate: { type: String },
  description: { type: String },
  isCurrent: { type: Boolean, required: true },
});

const EducationSchema = new Schema<Education>({
  institution: { type: String },
  degree: { type: String },
  field: { type: String },
  graduationDate: { type: String },
  gpa: { type: String },
});

const ProjectSchema = new Schema<Project>({
  name: { type: String },
  type: { type: String },
  description: { type: String },
});

const ResumeSchema = new Schema<ResumeSchemaType>(
  {
    personalInfo: { type: PersonalInfoSchema },
    userId: { type: String },
    title: { type: String },
    public: { type: Boolean, required: true, default: false },
    professionalSummary: { type: String },
    skills: { type: [String], default: [] },
    experience: { type: [ExperienceSchema], default: [] },
    education: { type: [EducationSchema], default: [] },
    template: {
      type: String,
      required: true,
      enum: templates.map((item) => item.value),
      default: "classic",
    },
    accentColor: {
      type: String,
      required: true,
      enum: accentColors.map((item) => item.value),
      default: "#3B82F6",
    },
    projects: { type: [ProjectSchema], default: [] },
  },
  { timestamps: true }
);

const resumeModel: Model<ResumeSchemaType> = mongoose.models.Resume || mongoose.model("Resume", ResumeSchema, "resumes");

export default resumeModel;
