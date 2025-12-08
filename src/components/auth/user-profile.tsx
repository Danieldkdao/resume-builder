import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { cacheLife } from "next/cache";
import Image from "next/image";
import { LuCircleUserRound } from "react-icons/lu";
import { connectDB } from "@/db/db";

const getUserSession = async (headers: Headers) => {
  "use cache";
  cacheLife("days");
  const session = await auth.api.getSession({ headers });
  return session;
};

const UserProfile = async () => {
  await connectDB();
  const h = await headers();
  const session = await getUserSession(h);
  if (!session) return;
  return (
    <div className="flex items-center gap-2">
      {session.user.image ? (
        <Image
          src={session.user.image}
          alt={`${session.user.name}'s profile image`}
          width={30}
          height={30}
          className="rounded-full"
        />
      ) : (
        <LuCircleUserRound size={30} />
      )}
      <h1 className="text-lg font-medium hidden md:block">{session.user.name}</h1>
    </div>
  );
};

export default UserProfile;
