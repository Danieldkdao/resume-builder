import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import type { ReactNode } from "react";

const SessionCondition = async ({
  alternate,
  children,
}: {
  alternate: ReactNode;
  children: ReactNode;
}) => {
  const h = await headers();
  const session = await auth.api.getSession({ headers: h });
  if(session) return alternate;
  return children;
};

export default SessionCondition;
