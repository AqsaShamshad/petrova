import NextAuth, { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: string;
      username: string;
      avatar?: string;
      currentStep?: number;
      bio?: string;  
      site?: string;
    } & DefaultSession["user"];
  }

  interface User {
    id: string;
    role: string;
    username: string;
    avatar?: string;
    currentStep?: number | null;
    bio?: string;   
    site?: string;  
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: string;
    username: string;
    avatar?: string;
    currentStep?: number;
    bio?: string;   
    site?: string;  
  }
}
