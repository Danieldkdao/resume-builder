import Image from "next/image";
import Logo from "@/../public/logo.svg";
import { Suspense } from "react";
import UserProfile from "../auth/user-profile";
import LogoutButton from "../auth/logout-button";
import Link from "next/link";

const UserProfileSkeleton = () => {
  return (
    <div className="flex items-center gap-2">
      <div className="bg-gray-100 rounded-full size-8"></div>
      <div className="text-lg font-medium">Loading...</div>
    </div>
  );
};

const AppHeader = () => {
  return (
    <div className="flex justify-center bg-white shadow-md w-full">
      <div className="container flex items-center justify-between py-4 px-4 lg:px-0">
        <Link href="/">
          <Image src={Logo} alt="Resume Builder Logo" width={140} />
        </Link>
        <div className="flex items-center gap-2">
          <Suspense fallback={<UserProfileSkeleton />}>
            <UserProfile />
          </Suspense>
          <LogoutButton />
        </div>
      </div>
    </div>
  );
};

export default AppHeader;
