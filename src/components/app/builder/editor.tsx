"use client";

import { FiLayout } from "react-icons/fi";
import PersonalInfo1 from "./editor-stages/personal-info";
import { LuChevronLeft, LuChevronRight, LuPalette } from "react-icons/lu";
import { useState } from "react";
import { useResume } from "@/hooks/useResume";
import toast from "react-hot-toast";
import LoadingSpinner from "@/components/general/loading-spinner";
import { saveResumeChangesAction } from "@/lib/actions";

const ResumeEditor = () => {
  const [loading, setLoading] = useState(false);
  const { resumeData } = useResume();

  const handleSaveChanges = async () => {
    if (loading) return;
    toast.loading("Saving changes...");
    setLoading(true);
    try {
      const response = await saveResumeChangesAction(resumeData);
      toast.removeAll();
      if(response.success){
        toast.success(response.message);
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to save changes.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="col-span-5 space-y-2 bg-white border border-gray-200 rounded-md overflow-hidden p-4 relative">
      <hr className="absolute top-0 left-0 right-0 border-2 border-gray-200 rounded-t-md"></hr>
      <hr
        className="absolute top-0 left-0 h-1 bg-linear-to-r from-green-500 to-green-600 border-none transition-all duration-2000"
        style={{ width: "50%" }}
      ></hr>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 py-2 px-3 rounded-md bg-blue-100 text-blue-600 text-sm hover:ring-1 hover:ring-blue-400 cursor-pointer transition">
            <FiLayout />
            Template
          </button>
          <button className="flex items-center gap-2 py-2 px-3 rounded-md bg-purple-100 text-purple-600 text-sm hover:ring-1 hover:ring-purple-400 cursor-pointer transition">
            <LuPalette />
            Accent
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 py-2 px-3 rounded-md text-gray-600 hover:bg-gray-50 text-sm font-medium cursor-pointer transition">
            <LuChevronLeft />
            Previous
          </button>
          <button className="flex items-center gap-2 py-2 px-3 rounded-md text-gray-600 hover:bg-gray-50 text-sm font-medium cursor-pointer transition">
            Next
            <LuChevronRight />
          </button>
        </div>
      </div>
      <hr className="text-gray-300" />
      <div className="py-4">
        <PersonalInfo1 />
      </div>
      <button
        disabled={loading}
        onClick={handleSaveChanges}
        className={`py-2 px-6 text-green-600 rounded-lg border-[1.5] border-green-300 bg-green-100 ${
          loading
            ? "opacity-60 cursor-not-allowed"
            : "hover:border-green-400 cursor-pointer"
        } text-sm transition flex justify-center`}
      >
        {loading ? (
          <LoadingSpinner
            color="border-green-600"
            thickness="border-2"
            size="size-6"
          />
        ) : (
          "Save Changes"
        )}
      </button>
    </div>
  );
};

export default ResumeEditor;
