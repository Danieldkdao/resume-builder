import LoadingSpinner from "@/components/general/loading-spinner";
import ViewMain from "@/components/view/view-main";
import { Suspense } from "react";

const LoadingState = () => {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <LoadingSpinner
        color="border-gray-600"
        thickness="border-2"
        size="size-10"
      />
    </div>
  );
};

const Page = ({ params }: { params: Promise<{ id: string }> }) => {
  return (
    <div className="min-h-screen w-full bg-gray-50 overflow-auto">
      <div className="flex justify-center py-8">
        <Suspense fallback={<LoadingState />}>
          <ViewMain params={params} />
        </Suspense>
      </div>
    </div>
  );
};

export default Page;
