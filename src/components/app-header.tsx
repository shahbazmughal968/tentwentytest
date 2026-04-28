"use client";

import Link from "next/link";
import { useState } from "react";
import { LogoutButton } from "@/components/logout-button";

type AppHeaderProps = {
  userName: string;
};

export const AppHeader = ({ userName }: AppHeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="border-b border-[#e5e5e5] bg-white px-4 py-3 md:px-8 md:py-0">
      <div className="flex h-14 items-center justify-between">
        <div className="flex items-center gap-8">
          <p className="text-[26px] font-semibold leading-none text-[#1f1f1f]">
            ticktock
          </p>

          <nav className="hidden items-center gap-8 md:flex">
            <Link href="/dashboard" className="text-sm font-medium text-[#202020]">
              Home
            </Link>
            <Link href="/timesheet" className="text-sm font-medium text-[#202020]">
              Timesheets
            </Link>
          </nav>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <span className="truncate text-sm font-medium text-[#585858]">
            {userName}
          </span>
          <LogoutButton />
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen(true)}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-[#d9d9d9] text-[#585858] md:hidden"
          aria-label="Open menu"
        >
          ☰
        </button>
      </div>

      {isMenuOpen ? (
        <div className="fixed inset-0 z-40 md:hidden">
          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close menu overlay"
            className="absolute inset-0 bg-black/30"
          />
          <aside className="absolute right-0 top-0 flex h-full w-[280px] flex-col border-l border-[#e5e5e5] bg-white p-5 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-lg font-semibold text-[#1f1f1f]">Menu</p>
              <button
                type="button"
                onClick={closeMenu}
                className="rounded-md border border-[#d9d9d9] px-2 py-1 text-sm text-[#585858]"
                aria-label="Close menu"
              >
                ✕
              </button>
            </div>

            <p className="mb-4 truncate text-sm font-medium text-[#585858]">
              {userName}
            </p>

            <nav className="flex flex-col gap-3">
              <Link
                href="/dashboard"
                onClick={closeMenu}
                className="rounded-md px-2 py-2 text-sm font-medium text-[#202020] hover:bg-[#f6f6f6]"
              >
                Home
              </Link>
              <Link
                href="/timesheet"
                onClick={closeMenu}
                className="rounded-md px-2 py-2 text-sm font-medium text-[#202020] hover:bg-[#f6f6f6]"
              >
                Timesheets
              </Link>
            </nav>

            <div className="mt-auto pt-5">
              <LogoutButton />
            </div>
          </aside>
        </div>
      ) : null}
    </header>
  );
};
