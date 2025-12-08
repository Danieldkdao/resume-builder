"use client";

import { useResume } from "@/hooks/useResume";
import { togglePublicAction } from "@/lib/actions";
import { useState } from "react";
import toast from "react-hot-toast";
import { LuDownload, LuEye, LuEyeOff, LuShare2 } from "react-icons/lu";
import RenderTemplate from "./render-template";

const Resume = () => {
  const { resumeData, setResumeData } = useResume();
  const [loading, setLoading] = useState(false);
  if (!resumeData) return;

  const toggleIsPublic = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const response = await togglePublicAction(
        resumeData._id,
        !resumeData.public
      );
      if (response.success) {
        toast.success(response.message);
        setResumeData((prev) => {
          if (prev) return { ...prev, public: !prev.public };
          return null;
        });
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to save settings.");
    } finally {
      setLoading(false);
    }
  };

  const shareLink = async () => {
    const frontendUrl = window.location.href.split("/app/")[0];
    const viewUrl = `${frontendUrl}/view/${resumeData._id}`;
    if (navigator.share) {
      navigator.share({ url: viewUrl, text: "My Resume" });
    } else {
      toast.error("Sharing not supported on this browser.");
    }
  };
  return (
    <div className="col-span-7 space-y-4">
      <div className="w-full flex justify-end">
        <div className="flex items-center gap-2 flex-wrap">
          {resumeData.public && (
            <button
              onClick={shareLink}
              className="flex items-center gap-2 text-blue-600 bg-linear-to-br from-blue-100 hover:ring-1 hover:ring-blue-300 transition to-blue-200 rounded-md py-1.5 px-3 cursor-pointer text-xs font-medium"
            >
              <LuShare2 />
              Share
            </button>
          )}
          <button
            disabled={loading}
            onClick={toggleIsPublic}
            className={`flex items-center gap-2 text-purple-600 bg-linear-to-br from-purple-100 ${
              loading
                ? "opacity-60 cursor-not-allowed"
                : "hover:ring-1 hover:ring-purple-300 cursor-pointer"
            } transition to-purple-200 rounded-md py-1.5 px-3 text-xs font-medium`}
          >
            {resumeData.public ? (
              <>
                <LuEye />
                Public
              </>
            ) : (
              <>
                <LuEyeOff />
                Private
              </>
            )}
          </button>
          <button
            onClick={print}
            className="flex items-center gap-2 text-green-600 bg-linear-to-br from-green-100 hover:ring-1 hover:ring-green-300 transition to-green-200 rounded-md py-1.5 px-3 cursor-pointer text-xs font-medium"
          >
            <LuDownload />
            Download
          </button>
        </div>
      </div>
      <div>
        <RenderTemplate data={resumeData} />
      </div>
    </div>
  );
};

export default Resume;
