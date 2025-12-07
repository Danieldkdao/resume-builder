import AppHeader from "@/components/app/header";
import type { ReactNode } from "react";

const AppLayout = async ({ children }: { children: ReactNode }) => {
  return (
    <div className="flex flex-col items-center bg-gray-50 overflow-auto h-screen w-full">
      <AppHeader />
      <div className="container py-8 px-4 lg:px-0">
        {children}
      </div>
    </div>
  );
};

export default AppLayout;
