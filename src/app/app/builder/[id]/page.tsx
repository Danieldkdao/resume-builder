import Builder from "@/components/app/builder/builder";
import { Suspense } from "react";

const BuilderPage = () => {

  return (
    <div className="w-full">
      <Suspense>
        <Builder />
      </Suspense>
    </div>
  );
};

export default BuilderPage;
