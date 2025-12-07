import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";

const AppPage = async () => {
  const h = await headers();
  const session = await auth.api.getSession({ headers: h });
  if(!session) return;
  return <div>
    <h1 className="text-xl font-medium">Hi, {session.user.name}</h1>
    
  </div>;
};

export default AppPage;
