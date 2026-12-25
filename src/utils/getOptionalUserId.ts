// utils/getOptionalUserId.ts
import { getToken } from "next-auth/jwt";
import { NextRequest } from "next/server";

export const getOptionalUserId = async (
  req: NextRequest
): Promise<string> => {
  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET,
  });

  return token?.id ?? "";
};
