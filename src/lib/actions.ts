"use server";

import { headers } from "next/headers";
import type { Resume } from "./types";
import { auth } from "./auth/auth";
import resumeModel from "@/db/schemas/resumeModel";
import mongoose from "mongoose";
import { connectDB } from "@/db/db";
import { updateTag } from "next/cache";

export const fetchResume = async (id: string) => {
  const h = await headers();
  const session = await auth.api.getSession({ headers: h });
  if (!session) return null;
  await connectDB();
  const validIdChecker = mongoose.Types.ObjectId;
  if (!validIdChecker.isValid(id)) return null;
  try {
    const resume = await resumeModel.findOne({
      _id: id,
      userId: session.user.id,
    });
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
    updateTag(`resumes-${session.user.id}`);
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

export const togglePublicAction = async (id: string, newState: boolean) => {
  try {
    const h = await headers();
    const session = await auth.api.getSession({ headers: h });
    if (!session) return { success: false, message: "Unauthorized." };
    const response = await resumeModel.findOneAndUpdate(
      { _id: id, userId: session.user.id },
      { $set: { public: newState } }
    );
    if (response == null)
      return { success: false, message: "Resume not found." };
    return { success: true, message: "Saved successfully!" };
  } catch (error) {
    console.error(error);
    return { success: false, message: "Failed to toggle public view." };
  }
};

export const deleteResumeAction = async (id: string) => {
  try {
    const h = await headers();
    const session = await auth.api.getSession({ headers: h });
    if (!session) return { success: false, message: "Unauthorized." };
    const response = await resumeModel.findOneAndDelete({
      _id: id,
      userId: session.user.id,
    });
    if (response == null)
      return { success: false, message: "Resume not found." };
    updateTag(`resumes-${session.user.id}`);
    return { success: true, message: "Resume deleted successfully!" };
  } catch (error) {
    console.error(error);
    return { success: false, message: "Failed to delete resume." };
  }
};

export const updateResumeTitleAction = async (id: string, newTitle: string) => {
  try {
    const h = await headers();
    const session = await auth.api.getSession({ headers: h });
    if (!session) return { success: false, message: "Unauthorized." };
    const response = await resumeModel.findOneAndUpdate(
      { _id: id, userId: session.user.id },
      {
        title: newTitle,
      }
    );
    if (response == null)
      return { success: false, message: "No resume found." };
    updateTag(`resumes-${session.user.id}`);
    return { success: true, message: "Title updated successfully!" };
  } catch (error) {
    console.error(error);
    return { success: false, message: "Failed to update resume title." };
  }
};
