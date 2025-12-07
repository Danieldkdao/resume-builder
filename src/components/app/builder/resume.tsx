import ClassicTemplate from "@/components/templates/ClassicTemplate";
import MinimalImageTemplate from "@/components/templates/MinimalImageTemplate";
import MinimalTemplate from "@/components/templates/MinimalTemplate";
import ModernTemplate from "@/components/templates/ModernTemplate";
import { useResume } from "@/hooks/useResume";

const Resume = () => {
  const { resumeData } = useResume();
  if (!resumeData) return;

  const correspondingTemplates = {
    classic: <ClassicTemplate data={resumeData} />,
    "minimal-image": <MinimalImageTemplate data={resumeData} />,
    minimal: <MinimalTemplate data={resumeData} />,
    modern: <ModernTemplate data={resumeData} />
  }

  return <div className="col-span-7">
    {correspondingTemplates[resumeData.template]}
  </div>;
};

export default Resume;
