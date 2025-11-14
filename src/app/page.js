"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/welcome"); // ✅ Safest client-side redirect
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen text-gray-700 text-xl">
      Redirecting to Welcome Page...
    </div>
  );
}
