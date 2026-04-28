"use client";

import { signOut } from "next-auth/react";

export const LogoutButton = () => {
  const handleLogout = async () => {
    await signOut({ callbackUrl: "/" });
  };

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="rounded-md border border-[#d9d9d9] px-3 py-1.5 text-sm font-medium text-[#585858] transition hover:bg-[#f2f2f2]"
    >
      Logout
    </button>
  );
};
