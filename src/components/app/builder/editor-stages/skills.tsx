"use client";

import { useResume } from "@/hooks/useResume";
import { useState } from "react";
import { LuPlus, LuSparkles, LuX } from "react-icons/lu";

const Skills6 = () => {
  const { resumeData, setResumeData } = useResume();
  const [newSkill, setNewSkill] = useState("");
  if (!resumeData) return;

  const addNewSkill = () => {
    setResumeData((prev) => {
      if (prev) return { ...prev, skills: [...prev.skills, newSkill] };
      return null;
    });
    setNewSkill("");
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-semibold">Skills</h1>
        <p className="text-sm text-gray-600">
          Add your technical and soft skills
        </p>
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          placeholder="Enter a skill (e.g., JavaScript, Project Management)"
          className="border flex-1 border-gray-300 w-full rounded-lg outline-none focus:ring-2 py-2 px-3 text-sm focus:ring-blue-500"
        />
        <button
          onClick={addNewSkill}
          className="px-4 rounded-lg cursor-pointer bg-blue-600 text-white hover:bg-blue-800 flex items-center gap-2 text-sm transition"
        >
          <LuPlus />
          Add
        </button>
      </div>
      {resumeData.skills.length === 0 ? (
        <div className="w-full flex flex-col items-center p-5 text-gray-500">
          <LuSparkles size={45} className="text-gray-300 mb-2" />
          <h1 className="text-center">No skills added yet!</h1>
          <p className="text-sm text-center">
            Add your technical and soft skills above
          </p>
        </div>
      ) : (
        <div className="flex gap-2 flex-wrap">
          {resumeData.skills.map((item, index) => {
            return (
              <div
                key={index}
                className="bg-blue-100 py-1.5 px-3 rounded-full flex items-center gap-1 text-blue-800"
              >
                <p className="text-sm">{item}</p>
                <button
                  onClick={() =>
                    setResumeData((prev) => {
                      if (prev)
                        return {
                          ...prev,
                          skills: prev.skills.filter((_, i) => i !== index),
                        };
                      return null;
                    })
                  }
                  className="p-1 rounded-full hover:bg-blue-200 cursor-pointer transition"
                >
                  <LuX size={12} />
                </button>
              </div>
            );
          })}
        </div>
      )}
      <div className="bg-blue-50 rounded-lg p-3">
        <p className="text-blue-800 text-sm">
          <span className="font-bold">Tip: </span>Add 8-12 relevant skills.
          Include both technical skills (programming languages, tools) and soft
          skills (leadership, communication).
        </p>
      </div>
    </div>
  );
};

export default Skills6;
