"use client";

import { useResume } from "@/hooks/useResume";
import type { Project } from "@/lib/types";
import { LuFolder, LuPlus, LuTrash2 } from "react-icons/lu";

const Projects5 = () => {
  const { resumeData, setResumeData } = useResume();
  if (!resumeData) return;

  const addNewProject = () => {
    const newProject: Project = {
      name: "",
      type: "",
      description: "",
    };
    setResumeData((prev) => {
      if (prev) return { ...prev, projects: [...prev.projects, newProject] };
      return null;
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold">Projects</h1>
          <p className="text-sm text-gray-600">Add your projects</p>
        </div>
        <button
          onClick={addNewProject}
          className="rounded-lg py-1 px-2 bg-green-100 text-green-700 flex items-center gap-1 text-sm cursor-pointer hover:bg-green-200 transition"
        >
          <LuPlus />
          Add Project
        </button>
      </div>
      {resumeData.projects.length === 0 ? (
        <div className="w-full flex flex-col items-center p-5 text-gray-500">
          <LuFolder size={45} className="text-gray-300 mb-2" />
          <h1 className="text-center">No projects added yet!</h1>
          <p className="text-sm text-center">
            Click "Add Project" to get started.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {resumeData.projects.map((item, index) => {
            return (
              <div
                key={item._id || index}
                className="p-4 rounded-md border border-gray-300 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between mb-2">
                  <h1>Project #{index + 1}</h1>
                  <button
                    onClick={() =>
                      setResumeData((prev) => {
                        if (prev) {
                          return {
                            ...prev,
                            projects: prev.projects.filter(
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
                <input
                  type="text"
                  value={item.name}
                  onChange={(e) =>
                    setResumeData((prev) => {
                      if (prev) {
                        return {
                          ...prev,
                          projects: prev.projects.map((prj, i) => {
                            if (i === index)
                              return { ...prj, name: e.target.value };
                            return prj;
                          }),
                        };
                      }
                      return null;
                    })
                  }
                  placeholder="Project Name"
                  className="border flex-1 border-gray-300 w-full rounded-lg outline-none focus:ring-2 py-2 px-3 text-sm focus:ring-blue-500"
                />
                <input
                  type="text"
                  value={item.type}
                  onChange={(e) =>
                    setResumeData((prev) => {
                      if (prev) {
                        return {
                          ...prev,
                          projects: prev.projects.map((prj, i) => {
                            if (i === index)
                              return { ...prj, type: e.target.value };
                            return prj;
                          }),
                        };
                      }
                      return null;
                    })
                  }
                  placeholder="Project Type"
                  className="border flex-1 border-gray-300 w-full rounded-lg outline-none focus:ring-2 py-2 px-3 text-sm focus:ring-blue-500"
                />
                <textarea
                  placeholder="Describe your project..."
                  value={item.description}
                  onChange={(e) =>
                    setResumeData((prev) => {
                      if (prev) {
                        return {
                          ...prev,
                          projects: prev.projects.map((prj, i) => {
                            if (i === index)
                              return { ...prj, description: e.target.value };
                            return prj;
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
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Projects5;
