"use client";

import { authClient } from "@/lib/auth/auth-client";
import { useRouter } from "next/navigation";

const LogoutButton = () => {
  const router = useRouter();
  return (
    <button
      onClick={async () => {
        if(!confirm("Are you sure you want to sign out?")) return;
        await authClient.signOut();
        router.push("/");
      }}
      className="bg-gray-50 py-2 px-10 rounded-full cursor-pointer border border-gray-300"
    >
      Logout
    </button>
  );
};

export default LogoutButton;
