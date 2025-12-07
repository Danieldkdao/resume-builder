import { LuPlus } from "react-icons/lu";
import { FiUploadCloud } from "react-icons/fi";

const AppPage = async () => {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-4">
        <button className="py-16 rounded-md px-4 border bg-white border-gray-300 border-dashed flex flex-col items-center gap-2 cursor-pointer hover:border-indigo-500 hover:text-indigo-500 hover:shadow-lg transition">
          <div className="p-3 rounded-full bg-linear-to-br from-indigo-300 to-indigo-500">
            <LuPlus size={18} color="white" />
          </div>
          <h1>Create Resume</h1>
        </button>
        <button className="py-16 rounded-md px-4 border bg-white border-gray-300 border-dashed flex flex-col items-center gap-2 cursor-pointer hover:border-purple-500 hover:text-purple-500 hover:shadow-lg transition">
          <div className="p-3 rounded-full bg-linear-to-br from-purple-300 to-purple-500">
            <FiUploadCloud size={18} color="white" />
          </div>
          <h1>Upload Existing</h1>
        </button>
      </div>
      <hr className="text-gray-300"/>
    </div>
  );
};

export default AppPage;
