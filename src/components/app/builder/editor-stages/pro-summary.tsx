"use client";

import { useResume } from "@/hooks/useResume";

const ProSummary2 = () => {
  const { resumeData, setResumeData } = useResume();
  if(!resumeData) return;
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-semibold">Professional Summary</h1>
        <p className="text-sm text-gray-600">
          Add summary for your resume here
        </p>
      </div>
      <div>
        <textarea
          className="border border-gray-300 w-full rounded-lg outline-none focus:ring-2 py-2 px-3 text-sm focus:ring-blue-500 resize-none"
          placeholder="Write a compelling professional summary that highlights your key strengths and career objectives..."
          value={resumeData.professionalSummary}
          onChange={(e) => setResumeData(prev => {
            if(prev) return { ...prev, professionalSummary: e.target.value };
            return null;
          })}
          rows={6}
        ></textarea>
        <p className="text-xs text-gray-500 text-center">
          Tip: Keep it concise (3-4 sentences) and focus on your most relevant
          achievements and skills.
        </p>
      </div>
    </div>
  );
};

export default ProSummary2;
