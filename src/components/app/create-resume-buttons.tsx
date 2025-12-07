"use client";

import { useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import { FiUploadCloud } from "react-icons/fi";
import { LuPlus, LuX } from "react-icons/lu";
import LoadingSpinner from "../general/loading-spinner";
import { createNewResumeAction } from "@/lib/actions";
import { useRouter } from "next/navigation";

const CreateResumeButtons = () => {
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleCreateNewResume = async (e: FormEvent<HTMLFormElement>) => {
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
    try {
      const response = await createNewResumeAction(title);
      if (response.success && response.resumeId) {
        toast.success(response.message);
        router.push(`/app/builder/${response.resumeId}`);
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
      <div className="flex gap-4">
        <button
          onClick={() => setShowModal(true)}
          className="py-16 rounded-md px-4 border bg-white border-gray-300 border-dashed flex flex-col items-center gap-2 cursor-pointer hover:border-indigo-500 hover:text-indigo-500 hover:shadow-lg transition"
        >
          <div className="p-3 rounded-full bg-linear-to-br from-indigo-300 to-indigo-500">
            <LuPlus size={18} color="white" />
          </div>
          <h1 className="text-gray-600">Create Resume</h1>
        </button>
        <button className="py-16 rounded-md px-4 border bg-white border-gray-300 border-dashed flex flex-col items-center gap-2 cursor-pointer hover:border-purple-500 hover:text-purple-500 hover:shadow-lg transition">
          <div className="p-3 rounded-full bg-linear-to-br from-purple-300 to-purple-500">
            <FiUploadCloud size={18} color="white" />
          </div>
          <h1 className="text-gray-600">Upload Existing</h1>
        </button>
      </div>
      <div
        onClick={() => setShowModal(false)}
        className={`fixed inset-0 bg-black/70 backdrop-blur flex items-center justify-center ${
          showModal ? "opacity-100" : "opacity-0 pointer-events-none"
        } transition`}
      >
        <form
          onSubmit={(e) => handleCreateNewResume(e)}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-md p-6 flex flex-col gap-4 w-full max-w-96"
        >
          <div className="w-full flex items-center justify-between">
            <h1 className="text-xl font-bold">Create a Resume</h1>
            <button
              onClick={() => setShowModal(false)}
              className="cursor-pointer"
            >
              <LuX size={25} className="text-gray-400" />
            </button>
          </div>
          <input
            type="text"
            name="title"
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
              "Create Resume"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateResumeButtons;
