import type { Metadata } from "next";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/auth";
import { AppHeader } from "@/components/app-header";

export const metadata: Metadata = {
  title: "Ticktock",
  description: "Ticktock app workspace",
};

export default async function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/");
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#ffff]">
      <AppHeader userName={session.user?.name ?? "User"} />

      <main className="flex-1">{children}</main>
    </div>
  );
}
