import { connectDB } from "@/db/db";
import resumeModel from "@/db/schemas/resumeModel";
import { auth } from "@/lib/auth/auth";
import type { Resume } from "@/lib/types";
import { cacheTag } from "next/cache";
import { headers } from "next/headers";
import ResumeCard from "./builder/resume-card";
import ListResumesClient from "./list-resumes-client";

const fetchUserResumes = async (headers: Headers): Promise<Resume[]> => {
  "use cache";
  const session = await auth.api.getSession({ headers });
  if (!session) return [];
  cacheTag(`resumes-${session.user.id}`);
  await connectDB();
  const resumes = await resumeModel
    .find({ userId: session.user.id })
    .sort({ createdAt: -1, _id: -1 });
  return JSON.parse(JSON.stringify(resumes));
};

const ListResumes = async () => {
  const h = await headers();
  const resumes = await fetchUserResumes(h);
  return <ListResumesClient resumes={resumes} />;
};

export default ListResumes;
