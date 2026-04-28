import { withAuth } from "next-auth/middleware";

export const proxy = withAuth({
  secret: process.env.NEXTAUTH_SECRET ?? "dev-only-secret-change-in-production",
  pages: {
    signIn: "/",
  },
});

export const config = {
  matcher: ["/dashboard/:path*", "/timesheet/:path*"],
};
