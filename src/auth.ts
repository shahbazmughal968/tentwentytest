import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const DUMMY_USER = {
  id: "1",
  name: "John Doe",
  email: "john@ticktock.com",
  password: "password123",
};

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET ?? "dev-only-secret-change-in-production",
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/",
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email = credentials?.email as string | undefined;
        const password = credentials?.password as string | undefined;

        if (email !== DUMMY_USER.email || password !== DUMMY_USER.password) {
          return null;
        }

        return {
          id: DUMMY_USER.id,
          name: DUMMY_USER.name,
          email: DUMMY_USER.email,
          accessToken: `dummy-token-${Date.now()}`,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = user.accessToken as string;
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub ?? "";
      }
      session.accessToken = token.accessToken as string;

      return session;
    },
  },
};
