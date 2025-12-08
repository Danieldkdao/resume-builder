"use client";

import type { Resume } from "@/lib/types";
import ResumeCard from "./builder/resume-card";
import Modal from "../general/modal";
import LoadingSpinner from "../general/loading-spinner";
import { useState, type FormEvent } from "react";
import { useModal } from "@/hooks/useModal";
import { LuX } from "react-icons/lu";
import toast from "react-hot-toast";
import { updateResumeTitleAction } from "@/lib/actions";
import { useRouter } from "next/navigation";

const ListResumesClient = ({ resumes }: { resumes: Resume[] }) => {
  const [oldTitle, setOldTitle] = useState("");
  const [updateId, setUpdateId] = useState("");
  const [loading, setLoading] = useState(false);
  const { setShowModal, ifTwo } = useModal();
  const router = useRouter();

  const handleUpdateResumeTitle = async (e: FormEvent<HTMLFormElement>) => {
    if (loading) return;
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const title = formData.get("title");
    if (
      typeof title !== "string" ||
      (typeof title === "string" && !title.trim())
    ) {
      toast.error("Title cannot be empty.");
      return setLoading(false);
    }
    if (title.trim() === oldTitle.trim()) {
      toast.error("New title cannot be the same.");
      return setLoading(false);
    }
    try {
      const response = await updateResumeTitleAction(updateId, title.trim());
      if (response.success) {
        toast.success(response.message);
        setShowModal(false);
        router.refresh();
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to create new resume.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {resumes.map((resume) => {
          return (
            <ResumeCard
              key={resume._id}
              setOldTitle={setOldTitle}
              setUpdateId={setUpdateId}
              resume={resume}
            />
          );
        })}
      </div>
      {ifTwo && <Modal>
        <form
          onSubmit={(e) => handleUpdateResumeTitle(e)}
          className="flex flex-col gap-4"
        >
          <div className="w-full flex items-center justify-between">
            <h1 className="text-xl font-bold">Update Resume Title</h1>
            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="cursor-pointer"
            >
              <LuX size={25} className="text-gray-400" />
            </button>
          </div>
          <input
            type="text"
            name="title"
            defaultValue={oldTitle}
            placeholder="Enter resume title"
            className="border border-gray-300 py-2 px-4 outline-none rounded-md w-full focus:ring-2 focus:ring-green-600"
          />
          <button
            disabled={loading}
            type="submit"
            className={`py-2 rounded-md text-white bg-green-600 ${
              loading
                ? "opacity-60 cursor-not-allowed"
                : "hover:bg-green-700 cursor-pointer"
            } transition flex justify-center`}
          >
            {loading ? (
              <LoadingSpinner
                color="border-white"
                thickness="border-2"
                size="size-4"
              />
            ) : (
              "Update Title"
            )}
          </button>
        </form>
      </Modal>}
    </div>
  );
};

export default ListResumesClient;
