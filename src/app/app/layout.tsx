import AppHeader from "@/components/app/header";
import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";

const AppLayout = async ({ children }: { children: ReactNode }) => {
  const h = await headers();
  const session = await auth.api.getSession({ headers: h });
  if (!session) return redirect("/auth/login");
  return (
    <div>
      <AppHeader />
      {children}
    </div>
  );
};

export default AppLayout;
