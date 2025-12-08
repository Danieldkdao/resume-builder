"use client";

import { authClient } from "@/lib/auth/auth-client";
import { useRouter } from "next/navigation";
import { FaSignOutAlt } from "react-icons/fa";

const LogoutButton = () => {
  const router = useRouter();
  return (
    <button
      onClick={async () => {
        if(!confirm("Are you sure you want to sign out?")) return;
        await authClient.signOut();
        router.push("/");
      }}
      className="bg-gray-50 p-2 md:px-10 rounded-full cursor-pointer border border-gray-300"
    >
      <span className="hidden md:block">Logout</span>
      <FaSignOutAlt className="md:hidden"/>
    </button>
  );
};

export default LogoutButton;
