import AppHeader from "@/components/app/header";
import type { ReactNode } from "react";

const AppLayout = async ({ children }: { children: ReactNode }) => {
  return (
    <div className="flex flex-col items-center gap-8 bg-gray-50 h-screen w-full">
      <AppHeader />
      <div className="container">
        {children}
      </div>
    </div>
  );
};

export default AppLayout;
