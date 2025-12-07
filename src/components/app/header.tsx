"use client"

import { authClient } from "@/lib/auth/auth-client"
import { useRouter } from "next/navigation"

const AppHeader = () => {
  const router = useRouter();
  return (
    <div>
      <button onClick={async () => {
        await authClient.signOut();
        router.push("/");
        }}>Logout</button>
    </div>
  )
}

export default AppHeader