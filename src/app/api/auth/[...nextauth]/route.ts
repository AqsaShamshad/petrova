import NextAuth, { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import prisma from "@/lib/db";

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),

    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) return null;

        const user = await prisma.user.findUnique({
          where: { email: credentials.email },
        });

        if (!user || !user.password) return null;

        const isPasswordValid = await bcrypt.compare(
          credentials.password,
          user.password
        );

        if (!isPasswordValid) return null;

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          username: user.username,
          avatar: user.avatar ?? undefined,
          currentStep: user.currentStep ?? undefined,
          bio: user.bio ?? undefined,
          site: user.site ?? undefined,
        };
      },
    }),
  ],

  secret: process.env.NEXTAUTH_SECRET,

  session: {
    strategy: "jwt",
  },

  callbacks: {
    // 🧠 Google Sign In
    async signIn({ user, account }) {
      if (account?.provider === "google") {
        let dbUser = await prisma.user.findUnique({
          where: { email: user.email! },
        });

        if (!dbUser) {
          dbUser = await prisma.user.create({
            data: {
              email: user.email!,
              name: user.name ?? user.email!.split("@")[0],
              username: user.email!.split("@")[0],
              avatar: user.image,
              role: "USER",
              password: "",
            },
          });
        }

        // hydrate NextAuth user with DB data
        user.id = dbUser.id;
        (user as any).role = dbUser.role;
        (user as any).username = dbUser.username;
        (user as any).avatar = dbUser.avatar ?? undefined;
        (user as any).currentStep = dbUser.currentStep ?? undefined;
        (user as any).bio = dbUser.bio ?? undefined;
        (user as any).site = dbUser.site ?? undefined;
      }
      return true;
    },

    // 🔐 JWT
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as any).role;
        token.username = (user as any).username;
        token.avatar = (user as any).avatar;
        token.currentStep = (user as any).currentStep;
        token.bio = (user as any).bio;
        token.site = (user as any).site;
      }
      return token;
    },

    // 🧾 Session
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
        session.user.username = token.username as string;
        session.user.avatar = token.avatar as string;
        session.user.currentStep = token.currentStep as number;
        session.user.bio = token.bio as string;
        session.user.site = token.site as string;
      }
      return session;
    },
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
