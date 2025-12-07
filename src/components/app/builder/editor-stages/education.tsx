"use client";

import { useResume } from "@/hooks/useResume";
import type { Education } from "@/lib/types";
import { LuGraduationCap, LuPlus, LuTrash2 } from "react-icons/lu";

const Education4 = () => {
  const { resumeData, setResumeData } = useResume();
  if (!resumeData) return;

  const addNewExperience = () => {
    const newEducation: Education = {
      institution: "",
      degree: "",
      field: "",
      graduationDate: "",
      gpa: "",
    };
    setResumeData((prev) => {
      if (prev)
        return { ...prev, education: [...prev.education, newEducation] };
      return null;
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold">Education</h1>
          <p className="text-sm text-gray-600">Add your education details</p>
        </div>
        <button
          onClick={addNewExperience}
          className="rounded-lg py-1 px-2 bg-green-100 text-green-700 flex items-center gap-1 text-sm cursor-pointer hover:bg-green-200 transition"
        >
          <LuPlus />
          Add Education
        </button>
      </div>
      {resumeData.education.length === 0 ? (
        <div className="w-full flex flex-col items-center p-5 text-gray-500">
          <LuGraduationCap size={45} className="text-gray-300 mb-2" />
          <h1 className="text-center">No education added yet!</h1>
          <p className="text-sm text-center">
            Click "Add Education" to get started.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {resumeData.education.map((item, index) => {
            return (
              <div
                key={item._id || index}
                className="p-4 rounded-md border border-gray-300 flex flex-col gap-2"
              >
                <div className="flex items-center justify-between mb-2">
                  <h1>Education #{index + 1}</h1>
                  <button
                    onClick={() =>
                      setResumeData((prev) => {
                        if (prev) {
                          return {
                            ...prev,
                            education: prev.education.filter(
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
                    value={item.institution}
                    onChange={(e) =>
                      setResumeData((prev) => {
                        if (prev) {
                          return {
                            ...prev,
                            education: prev.education.map((edu, i) => {
                              if (i === index)
                                return { ...edu, institution: e.target.value };
                              return edu;
                            }),
                          };
                        }
                        return null;
                      })
                    }
                    placeholder="Institution Name"
                    className="border flex-1 border-gray-300 w-full rounded-lg outline-none focus:ring-2 py-2 px-3 text-sm focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    value={item.degree}
                    onChange={(e) =>
                      setResumeData((prev) => {
                        if (prev) {
                          return {
                            ...prev,
                            education: prev.education.map((edu, i) => {
                              if (i === index)
                                return { ...edu, degree: e.target.value };
                              return edu;
                            }),
                          };
                        }
                        return null;
                      })
                    }
                    placeholder="Degree (e.g., Bachelor's, Master's, PhD)"
                    className="border flex-1 border-gray-300 w-full rounded-lg outline-none focus:ring-2 py-2 px-3 text-sm focus:ring-blue-500"
                  />
                </div>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={item.field}
                    onChange={(e) =>
                      setResumeData((prev) => {
                        if (prev) {
                          return {
                            ...prev,
                            education: prev.education.map((edu, i) => {
                              if (i === index)
                                return { ...edu, field: e.target.value };
                              return edu;
                            }),
                          };
                        }
                        return null;
                      })
                    }
                    placeholder="Field of Study"
                    className="border flex-1 border-gray-300 w-full rounded-lg outline-none focus:ring-2 py-2 px-3 text-sm focus:ring-blue-500"
                  />
                  <input
                    type="month"
                    value={item.graduationDate}
                    onChange={(e) =>
                      setResumeData((prev) => {
                        if (prev) {
                          return {
                            ...prev,
                            education: prev.education.map((edu, i) => {
                              if (i === index)
                                return {
                                  ...edu,
                                  graduationDate: e.target.value,
                                };
                              return edu;
                            }),
                          };
                        }
                        return null;
                      })
                    }
                    placeholder="Job Title"
                    className="border flex-1 border-gray-300 w-full rounded-lg outline-none focus:ring-2 py-2 px-3 text-sm focus:ring-blue-500 cursor-pointer"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={item.gpa}
                    onChange={(e) =>
                      setResumeData((prev) => {
                        if (prev) {
                          return {
                            ...prev,
                            education: prev.education.map((edu, i) => {
                              if (i === index)
                                return { ...edu, gpa: e.target.value };
                              return edu;
                            }),
                          };
                        }
                        return null;
                      })
                    }
                    placeholder="GPA"
                    className="border flex-1 border-gray-300 w-full rounded-lg outline-none focus:ring-2 py-2 px-3 text-sm focus:ring-blue-500"
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Education4;
