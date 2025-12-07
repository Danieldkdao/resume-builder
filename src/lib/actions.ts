"use server";

import { headers } from "next/headers";
import type { Resume } from "./types";
import { auth } from "./auth/auth";
import resumeModel from "@/db/schemas/resumeModel";
import mongoose from "mongoose";
import { cacheTag } from "next/cache";
import { connectDB } from "@/db/db";

export const fetchResume = async (id: string) => {
  "use cache";
  cacheTag("resumes", `resume-${id}`);
  await connectDB();
  const validIdChecker = mongoose.Types.ObjectId;
  if (!validIdChecker.isValid(id)) return null;
  try {
    const resume = await resumeModel.findById(id);
    return JSON.parse(JSON.stringify(resume));
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const createNewResumeAction = async (title: string) => {
  const h = await headers();
  const session = await auth.api.getSession({ headers: h });
  if (session == null)
    return {
      success: false,
      message: "You must be signed in to create a resume.",
    };
  const newResume: Pick<
    Resume,
    "personalInfo" | "title" | "userId" | "professionalSummary"
  > = {
    title,
    personalInfo: {
      fullName: "",
      email: "",
      phone: "",
      profession: "",
      location: "",
      linkedin: "",
      website: "",
      image: null,
    },
    userId: session.user.id,
    professionalSummary: "",
  };
  try {
    await connectDB();
    const resume = await resumeModel.create(newResume);
    if (!resume) throw new Error("No resume created.");
    return {
      success: true,
      message: "Resume created successfully!",
      resumeId: String(resume._id),
    };
  } catch (error) {
    console.error(error);
    return { success: false, message: "Failed to create resume." };
  }
};

export const saveResumeChangesAction = async (resume: Resume | null) => {
  if (resume == null) return { success: false, message: "No resume found." };
  await connectDB();
  try {
    await resumeModel.findByIdAndUpdate(resume._id, resume);
    return { success: true, message: "Changes saved successfully!" };
  } catch (error) {
    console.error(error);
    return { success: false, message: "Failed to save changes." };
  }
};
