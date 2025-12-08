import ClassicTemplate from "@/components/templates/ClassicTemplate";
import MinimalImageTemplate from "@/components/templates/MinimalImageTemplate";
import MinimalTemplate from "@/components/templates/MinimalTemplate";
import ModernTemplate from "@/components/templates/ModernTemplate";
import type { Resume } from "@/lib/types";
import { LuInbox } from "react-icons/lu";

const RenderTemplate = ({ data }: { data: Resume | null }) => {
  if (data == null)
    return (
      <div className="min-h-80 flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/60 p-8 text-slate-700">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white text-blue-500 shadow-sm">
          <LuInbox className="h-8 w-8" />
        </div>
        <h3 className="text-lg font-semibold text-slate-900">
          No resume data found
        </h3>
        <p className="mt-2 max-w-md text-center text-sm text-slate-600">
          Start adding your information to see a live preview of your resume
          here, including your experience, skills, and contact details.
        </p>
      </div>
    );

  const correspondingTemplates = {
    classic: <ClassicTemplate data={data} />,
    "minimal-image": <MinimalImageTemplate data={data} />,
    minimal: <MinimalTemplate data={data} />,
    modern: <ModernTemplate data={data} />,
  };

  return correspondingTemplates[data.template];
};

export default RenderTemplate;
