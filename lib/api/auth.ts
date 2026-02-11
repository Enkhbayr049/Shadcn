import { type NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { api } from "../axios";

const backendUrl = process.env.NEXT_PUBLIC_API_URL || "";

export const login = async (data: { email: string; password: string }) => {
  const res = await api.post("/login", data);
  return res.data;
};

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  },
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Имэйл", type: "email" },
        password: { label: "Нууц үг", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;
        try {
          const res = await fetch(`${backendUrl}/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email: credentials.email,
              password: credentials.password,
            }),
          });
          if (!res.ok) return null;
          const data = (await res.json()) as {
            token?: string;
            accessToken?: string;
            access_token?: string;
            user?: {
              id?: string;
              name?: string;
              email?: string;
              role?: string;
            };
          };
          const token =
            data.token ?? data.accessToken ?? data.access_token ?? "";
          const user = data.user;
          if (!token) return null;
          return {
            id: user?.id ?? "1",
            name: user?.name ?? credentials.email,
            email: user?.email ?? credentials.email,
            role: user?.role ?? "user",
            accessToken: token,
          };
        } catch {
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as { role?: string }).role;
        token.accessToken = (user as { accessToken?: string }).accessToken;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) session.user.role = token.role;
      session.accessToken = token.accessToken;
      return session;
    },
  },
};
