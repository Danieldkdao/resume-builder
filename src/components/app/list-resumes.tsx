import { connectDB } from "@/db/db";
import resumeModel from "@/db/schemas/resumeModel";
import { auth } from "@/lib/auth/auth";
import type { Resume } from "@/lib/types";
import { cacheTag } from "next/cache";
import { headers } from "next/headers";
import Link from "next/link";
import { LuFilePenLine, LuTrash } from "react-icons/lu";

const fetchUserResumes = async (headers: Headers): Promise<Resume[]> => {
  "use cache";
  const session = await auth.api.getSession({ headers });
  if (!session) return [];
  cacheTag(`resumes-${session.user.id}`);
  await connectDB();
  const resumes = await resumeModel.find({ userId: session.user.id });
  return JSON.parse(JSON.stringify(resumes));
};

const formatDate = (d: string | Date) => {
  const newDate = new Date(d);
  return newDate.toLocaleDateString();
};

const ListResumes = async () => {
  const h = await headers();
  const resumes = await fetchUserResumes(h);
  return (
    <div className="grid grid-cols-7 gap-4">
      {resumes.map((item) => {
        return (
          <Link href={`/app/builder/${item._id}`} key={item._id}>
            <div className="relative text-purple-600 bg-linear-to-br from-purple-100 to-purple-300 rounded-lg border border-purple-300 py-20 cursor-pointer px-4 flex flex-col gap-2 items-center justify-center group hover:shadow-lg transition">
              <button className="absolute top-1 right-1 hidden group-hover:block text-black p-1 cursor-pointer rounded hover:bg-white/50">
                <LuTrash />
              </button>
              <LuFilePenLine
                size={30}
                className="group-hover:scale-105 transition"
              />
              <h1 className="group-hover:scale-105 transition">{item.title}</h1>
              <p className="absolute text-xs text-purple-500 bottom-2">
                Updated on {formatDate(item.updatedAt)}
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default ListResumes;
