import CreateResumeButtons from "@/components/app/create-resume-buttons";
import ListResumes from "@/components/app/list-resumes";
import { Suspense } from "react";

const ListResumesSkeleton = () => {
  return (
    <div className="grid grid-cols-7 gap-4">
      {Array.from({ length: 7 }).map((_, idx) => (
        <div
          key={idx}
          className="relative bg-linear-to-br from-purple-100 to-purple-300 rounded-lg border border-purple-300 py-20 px-4 flex flex-col gap-3 items-center justify-center animate-pulse"
        >
          <div className="h-8 w-8 rounded bg-white/60" />
          <div className="h-4 w-24 rounded bg-white/60" />
          <div className="absolute bottom-2 h-3 w-28 rounded bg-white/60" />
        </div>
      ))}
    </div>
  );
};

const AppPage = async () => {
  return (
    <div className="flex flex-col gap-4">
      <CreateResumeButtons />
      <hr className="text-gray-300" />
      <Suspense fallback={<ListResumesSkeleton />}>
        <ListResumes />
      </Suspense>
    </div>
  );
};

export default AppPage;
