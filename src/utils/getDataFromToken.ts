// import jwt from "jsonwebtoken";
// import { NextRequest } from "next/server";

// export const getDataFromToken = (req: NextRequest) => {
//   try {
//     const token = req.cookies.get("token")?.value || "";
//     const decodedToken: any = jwt.verify(token, process.env.JWT_SECRET!);

//     return decodedToken.id;
//   } catch (error: any) {
//     return new Error(error.message);
//   }
// };
import { getToken } from "next-auth/jwt";
import { NextRequest } from "next/server";

export const getDataFromToken = async (req: NextRequest) => {
  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET,
  });

  if (!token?.id) {
    throw new Error("Unauthorized");
  }

  return token.id as string;
};
