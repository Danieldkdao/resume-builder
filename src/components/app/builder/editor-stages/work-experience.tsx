"use client";

import { useResume } from "@/hooks/useResume";
import type { Experience } from "@/lib/types";
import { LuBriefcase, LuPlus, LuTrash2 } from "react-icons/lu";

const WorkExperience3 = () => {
  const { resumeData, setResumeData } = useResume();
  if (!resumeData) return;

  const addNewExperience = () => {
    const newExperience: Experience = {
      company: "",
      position: "",
      description: "",
      startDate: "",
      endDate: "",
      isCurrent: false,
    };
    setResumeData((prev) => {
      if (prev)
        return { ...prev, experience: [...prev.experience, newExperience] };
      return null;
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold">Professional Experience</h1>
          <p className="text-sm text-gray-600">
            Add your relevant job experiences
          </p>
        </div>
        <button
          onClick={addNewExperience}
          className="rounded-lg py-1 px-2 bg-green-100 text-green-700 flex items-center gap-1 text-sm cursor-pointer hover:bg-green-200 transition"
        >
          <LuPlus />
          Add Experience
        </button>
      </div>
      {resumeData.experience.length === 0 ? (
        <div className="w-full flex flex-col items-center p-5 text-gray-500">
          <LuBriefcase size={45} className="text-gray-300 mb-2" />
          <h1 className="text-center">No work experiences added yet!</h1>
          <p className="text-sm text-center">
            Click "Add Experience" to get started.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {resumeData.experience.map((item, index) => {
            return (
              <div
                key={item._id || index}
                className="p-4 rounded-md border border-gray-300 flex flex-col gap-2"
              >
                <div className="flex items-center justify-between mb-2">
                  <h1>Experience #{index + 1}</h1>
                  <button
                    onClick={() =>
                      setResumeData((prev) => {
                        if (prev) {
                          return {
                            ...prev,
                            experience: prev.experience.filter(
                              (_, i) => i !== index
                            ),
                          };
                        }
                        return null;
                      })
                    }
                    className="cursor-pointer text-red-500 hover:text-red-700 transition"
                  >
                    <LuTrash2 />
                  </button>
                </div>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={item.company}
                    onChange={(e) =>
                      setResumeData((prev) => {
                        if (prev) {
                          return {
                            ...prev,
                            experience: prev.experience.map((exp, i) => {
                              if (i === index)
                                return { ...exp, company: e.target.value };
                              return exp;
                            }),
                          };
                        }
                        return null;
                      })
                    }
                    placeholder="Company Name"
                    className="border flex-1 border-gray-300 w-full rounded-lg outline-none focus:ring-2 py-2 px-3 text-sm focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    value={item.position}
                    onChange={(e) =>
                      setResumeData((prev) => {
                        if (prev) {
                          return {
                            ...prev,
                            experience: prev.experience.map((exp, i) => {
                              if (i === index)
                                return { ...exp, position: e.target.value };
                              return exp;
                            }),
                          };
                        }
                        return null;
                      })
                    }
                    placeholder="Job Title"
                    className="border flex-1 border-gray-300 w-full rounded-lg outline-none focus:ring-2 py-2 px-3 text-sm focus:ring-blue-500"
                  />
                </div>
                <div className="flex gap-3">
                  <input
                    type="month"
                    value={item.startDate}
                    onChange={(e) =>
                      setResumeData((prev) => {
                        if (prev) {
                          return {
                            ...prev,
                            experience: prev.experience.map((exp, i) => {
                              if (i === index)
                                return { ...exp, startDate: e.target.value };
                              return exp;
                            }),
                          };
                        }
                        return null;
                      })
                    }
                    placeholder="Company Name"
                    className="border flex-1 border-gray-300 w-full rounded-lg outline-none focus:ring-2 py-2 px-3 text-sm focus:ring-blue-500 cursor-pointer"
                  />
                  <input
                    type="month"
                    disabled={item.isCurrent}
                    value={item.endDate || ""}
                    onChange={(e) =>
                      setResumeData((prev) => {
                        if (prev) {
                          return {
                            ...prev,
                            experience: prev.experience.map((exp, i) => {
                              if (i === index)
                                return { ...exp, endDate: e.target.value };
                              return exp;
                            }),
                          };
                        }
                        return null;
                      })
                    }
                    placeholder="Job Title"
                    className={`border flex-1 border-gray-300 w-full rounded-lg outline-none focus:ring-2 py-2 px-3 text-sm focus:ring-blue-500 ${
                      item.isCurrent
                        ? "bg-gray-100 cursor-not-allowed"
                        : "cursor-pointer"
                    }`}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="currently"
                    className="cursor-pointer"
                    checked={item.isCurrent}
                    onChange={() =>
                      setResumeData((prev) => {
                        if (prev) {
                          return {
                            ...prev,
                            experience: prev.experience.map((exp, i) => {
                              if (i === index)
                                return { ...exp, isCurrent: !exp.isCurrent };
                              return exp;
                            }),
                          };
                        }
                        return null;
                      })
                    }
                  />
                  <label
                    htmlFor="currently"
                    className="cursor-pointer text-sm text-gray-700"
                  >
                    Currently working here
                  </label>
                </div>
                <div className="mt-2 flex flex-col gap-2">
                  <h1 className="text-sm font-medium text-gray-700">
                    Job Description
                  </h1>
                  <textarea
                    placeholder="Describe your key responsibilities and achievements..."
                    value={item.description}
                    onChange={(e) =>
                      setResumeData((prev) => {
                        if (prev) {
                          return {
                            ...prev,
                            experience: prev.experience.map((exp, i) => {
                              if (i === index)
                                return { ...exp, description: e.target.value };
                              return exp;
                            }),
                          };
                        }
                        return null;
                      })
                    }
                    rows={4}
                    className="border flex-1 border-gray-300 w-full resize-none rounded-lg outline-none focus:ring-2 py-2 px-3 text-sm focus:ring-blue-500"
                  ></textarea>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default WorkExperience3;
