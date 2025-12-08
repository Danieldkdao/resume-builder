"use client";

import { FiLayout } from "react-icons/fi";
import PersonalInfo1 from "./editor-stages/personal-info";
import {
  LuArrowLeft,
  LuCheck,
  LuChevronLeft,
  LuChevronRight,
  LuPalette,
} from "react-icons/lu";
import { useRef, useState } from "react";
import { useResume } from "@/hooks/useResume";
import toast from "react-hot-toast";
import LoadingSpinner from "@/components/general/loading-spinner";
import { saveResumeChangesAction } from "@/lib/actions";
import ProSummary2 from "./editor-stages/pro-summary";
import WorkExperience3 from "./editor-stages/work-experience";
import Education4 from "./editor-stages/education";
import Projects5 from "./editor-stages/projects";
import Skills6 from "./editor-stages/skills";
import { accentColors, templates } from "@/lib/utils";
import useClickOutside from "@/hooks/useClickOutside";
import Link from "next/link";

const ResumeEditor = () => {
  const [loading, setLoading] = useState(false);
  const [currentStage, setCurrentStage] = useState(0);
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [showPaletteModal, setShowPaletteModal] = useState(false);
  const { resumeData, setResumeData } = useResume();

  const templateDivRef = useRef(null);
  const paletteDivRef = useRef(null);

  useClickOutside(templateDivRef, () => setShowTemplateModal(false));
  useClickOutside(paletteDivRef, () => setShowPaletteModal(false));

  const handleSaveChanges = async () => {
    if (loading) return;
    toast.loading("Saving changes...");
    setLoading(true);
    try {
      const response = await saveResumeChangesAction(resumeData);
      toast.removeAll();
      if (response.success) {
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

  const stages = [
    <PersonalInfo1 />,
    <ProSummary2 />,
    <WorkExperience3 />,
    <Education4 />,
    <Projects5 />,
    <Skills6 />,
  ];

  const prevDisabled = currentStage - 1 < 0;
  const nextDisabled = currentStage + 1 >= stages.length;
  const percentComplete = `${Math.round(
    ((currentStage + 1) / stages.length) * 100
  )}%`;

  const handleStageChange = (increment: -1 | 1) => {
    if ((increment === 1 && nextDisabled) || (increment === -1 && prevDisabled))
      return;
    setCurrentStage((prev) => prev + increment);
  };

  return (
    <div className="col-span-5 space-y-4">
      <Link href="/app" className="flex py-0.5 items-center gap-2 text-gray-500 hover:text-gray-700 transition">
        <LuArrowLeft />
        Back to Dashboard
      </Link>
      <div className="w-full space-y-2 bg-white border border-gray-200 rounded-md overflow-hidden p-4 relative">
        <hr className="absolute top-0 left-0 right-0 border-2 border-gray-200 rounded-t-md"></hr>
        <hr
          className="absolute top-0 left-0 h-1 bg-linear-to-r from-green-500 to-green-600 border-none transition-all duration-2000"
          style={{ width: percentComplete }}
        ></hr>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 relative">
            <div ref={templateDivRef}>
              <button
                onClick={() => setShowTemplateModal(!showTemplateModal)}
                className="flex items-center gap-2 py-2 px-3 rounded-md bg-blue-100 text-blue-600 text-sm hover:ring-1 hover:ring-blue-400 cursor-pointer transition"
              >
                <FiLayout />
                Template
              </button>
              <div
                className={`absolute w-72 shadow-lg drop-shadow-md top-[120%] p-3 rounded-md bg-white space-y-2 transition ${
                  !showTemplateModal && "opacity-0 pointer-events-none"
                }`}
              >
                {templates.map((item, index) => {
                  const isSelected = item.value === resumeData?.template;
                  return (
                    <div
                      key={index}
                      onClick={() => {
                        setResumeData((prev) => {
                          if (prev) return { ...prev, template: item.value };
                          return null;
                        });
                        setShowTemplateModal(false);
                      }}
                      className={`w-full space-y-2 p-3 rounded-md border cursor-pointer ${
                        isSelected
                          ? "border-blue-500 bg-blue-100"
                          : "border-gray-300 hover:bg-gray-100"
                      } transition`}
                    >
                      <div className="flex items-center justify-between">
                        <h1 className="font-medium">{item.name}</h1>
                        {isSelected && (
                          <div className="bg-blue-400 rounded-full p-1 text-white">
                            <LuCheck size={12} />
                          </div>
                        )}
                      </div>
                      <p className="p-2 rounded-md bg-blue-50 text-xs italic text-gray-600">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
            <div ref={paletteDivRef}>
              <button
                onClick={() => setShowPaletteModal(!showPaletteModal)}
                className="flex items-center gap-2 py-2 px-3 rounded-md bg-purple-100 text-purple-600 text-sm hover:ring-1 hover:ring-purple-400 cursor-pointer transition"
              >
                <LuPalette />
                Accent
              </button>
              <div
                className={`absolute grid grid-cols-4 gap-2 w-60 z-100 shadow-lg drop-shadow-md top-[120%] p-3 rounded-md bg-white space-y-2 transition ${
                  !showPaletteModal && "opacity-0 pointer-events-none"
                }`}
              >
                {accentColors.map((item, index) => {
                  const isSelected = item.value === resumeData?.accentColor;
                  return (
                    <div
                      key={index}
                      onClick={() => {
                        setResumeData((prev) => {
                          if (prev) return { ...prev, accentColor: item.value };
                          return null;
                        });
                        setShowPaletteModal(false);
                      }}
                      className={`w-full cursor-pointer transition flex flex-col items-center gap-1.5 group`}
                    >
                      <div
                        className={`size-12 flex items-center justify-center rounded-full border-2 border-transparent group-hover:border-black/25 transition text-white`}
                        style={{ backgroundColor: item.value }}
                      >
                        {isSelected && <LuCheck size={22} />}
                      </div>
                      <h1 className="text-xs text-gray-600">{item.name}</h1>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {!prevDisabled && (
              <button
                onClick={() => handleStageChange(-1)}
                className="flex items-center gap-2 py-2 px-3 rounded-md text-gray-600 hover:bg-gray-50 text-sm font-medium cursor-pointer transition"
              >
                <LuChevronLeft />
                Previous
              </button>
            )}
            <button
              disabled={nextDisabled}
              onClick={() => handleStageChange(1)}
              className={`flex items-center gap-2 py-2 px-3 rounded-md text-gray-600 ${
                nextDisabled
                  ? "opacity-60 cursor-not-allowed"
                  : "hover:bg-gray-50 cursor-pointer"
              } text-sm font-medium transition`}
            >
              Next
              <LuChevronRight />
            </button>
          </div>
        </div>
        <hr className="text-gray-300" />
        <div className="py-4">{stages[currentStage]}</div>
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
    </div>
  );
};

export default ResumeEditor;
