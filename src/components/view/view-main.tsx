import { connectDB } from "@/db/db";
import resumeModel from "@/db/schemas/resumeModel";
import mongoose from "mongoose";
import { LuFileWarning } from "react-icons/lu";
import RenderTemplate from "../app/builder/render-template";

const ViewMain = async ({ params }: { params: Promise<{ id: string }> }) => {
  await connectDB();
  const { id } = await params;
  const validIdChecker = mongoose.Types.ObjectId;
  const resumeNotFoundState = (
    <div className="flex min-h-screen w-full items-center justify-center bg-gray-50">
      <div className="flex max-w-md flex-col items-center gap-3 rounded-2xl border border-gray-200 bg-white px-8 py-10 text-center shadow-sm">
        <span className="grid size-14 place-items-center rounded-full bg-orange-50 text-orange-500">
          <LuFileWarning className="size-8" />
        </span>
        <h2 className="text-xl font-semibold text-gray-900">
          Resume not found
        </h2>
        <p className="text-sm text-gray-600">
          This resume may have been deleted, made private, or the link could be
          incorrect.
        </p>
      </div>
    </div>
  );
  if (!validIdChecker.isValid(id)) {
    return resumeNotFoundState;
  }
  const data = await resumeModel.findOne({ _id: id, public: true });
  if (!data) {
    return resumeNotFoundState;
  }
  const resumeData = JSON.parse(JSON.stringify(data));
  return (
    <div className="max-w-[800px] w-full">
      <RenderTemplate data={resumeData} />
    </div>
  );
};

export default ViewMain;
