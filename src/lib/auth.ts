import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { PrismaAdapter } from "@auth/prisma-adapter";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  secret: process.env.AUTH_SECRET,
  session: { strategy: "jwt", maxAge: 30 * 24 * 60 * 60 },
  trustHost: true,
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email = String(credentials?.email || "").trim().toLowerCase();
        const password = String(credentials?.password || "");
        if (!email || !password) return null;
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user || !user.passwordHash) return null;
        const ok = await bcrypt.compare(password, user.passwordHash);
        if (!ok) return null;
        return { id: user.id, email: user.email, name: user.name, image: user.image } as any;
      },
    }),
  ],
  callbacks: {
    async authorized({ auth }) {
      // Used by middleware `auth` wrapper to decide if request is authorized
      return !!auth;
    },
    async jwt({ token, user }) {
      if (user) {
        token.sub = (user as any).id;
        try {
          const dbUser = await prisma.user.findUnique({ where: { id: (user as any).id }, select: { role: true } });
          (token as any).role = dbUser?.role || "VIEWER";
        } catch {
          (token as any).role = "VIEWER";
        }
      }
      // keep role persisted across JWT refreshes
      if (!(token as any).role && token.sub) {
        try {
          const dbUser = await prisma.user.findUnique({ where: { id: token.sub as string }, select: { role: true } });
          if (dbUser) (token as any).role = dbUser.role;
        } catch {}
      }
      return token;
    },
    async session({ session, token }) {
      if (token.sub && session.user) {
        (session.user as any).id = token.sub;
        (session.user as any).role = (token as any).role || "VIEWER";
        // keep email/name in sync
        if (token.email) session.user.email = token.email as string;
      }
      return session;
    },
  },
  pages: { signIn: "/admin/login" },
});
