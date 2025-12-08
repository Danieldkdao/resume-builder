"use client";

import { useModal } from "@/hooks/useModal";
import { deleteResumeAction } from "@/lib/actions";
import type { Resume } from "@/lib/types";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type Dispatch, type SetStateAction } from "react";
import toast from "react-hot-toast";
import { LuTrash, LuFilePenLine, LuPen } from "react-icons/lu";

const formatDate = (d: string | Date) => {
  const newDate = new Date(d);
  return newDate.toLocaleDateString();
};

const ResumeCard = ({
  resume,
  setOldTitle,
  setUpdateId,
}: {
  resume: Resume;
  setOldTitle: Dispatch<SetStateAction<string>>;
  setUpdateId: Dispatch<SetStateAction<string>>;
}) => {
  const [loading, setLoading] = useState(false);
  const { setShowModal, setIfTwo } = useModal();
  const router = useRouter();

  const handleDelete = async () => {
    if (loading) return;
    if (
      !confirm(
        "Are you sure you want to delete this resume? This action cannot be undone."
      )
    )
      return;
    toast.loading("Deleting resume...");
    setLoading(true);
    try {
      const response = await deleteResumeAction(resume._id);
      toast.removeAll();
      if (response.success) {
        toast.success(response.message);
        router.refresh();
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete resume.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = () => {
    setOldTitle(resume.title);
    setUpdateId(resume._id);
    setIfTwo(true);
    setShowModal(true);
  };

  return (
    <div
      key={resume._id}
      className="relative text-green-600 bg-linear-to-br from-green-100 to-green-300 rounded-lg border border-green-300 py-20 px-4 flex flex-col items-center justify-center group hover:shadow-lg transition h-full"
    >
      <div className="absolute top-1 right-1 hidden group-hover:flex items-center gap-1">
        <button
          onClick={handleUpdate}
          disabled={loading}
          className="text-black p-1 cursor-pointer rounded hover:bg-white/50"
        >
          <LuPen />
        </button>
        <button
          onClick={handleDelete}
          disabled={loading}
          className="text-black p-1 cursor-pointer rounded hover:bg-white/50"
        >
          <LuTrash />
        </button>
      </div>
      <Link href={`/app/builder/${resume._id}`}>
        <div className="flex flex-col items-center cursor-pointer">
          <LuFilePenLine
            size={30}
            className="group-hover:scale-105 transition"
          />
          <h1 className="group-hover:scale-105 transition text-center">
            {resume.title}
          </h1>
          <p className="absolute text-xs text-green-500 bottom-2">
            Updated on {formatDate(resume.updatedAt)}
          </p>
        </div>
      </Link>
    </div>
  );
};

export default ResumeCard;
