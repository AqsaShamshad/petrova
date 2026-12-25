"use client";

import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50">
      <LoginForm
        onSuccess={() => {
          router.push("/");
        }}
      />
    </main>
  );
}



// "use client";
// import { signIn, signOut, useSession } from "next-auth/react";
// import React, { useEffect } from "react";
// import { Button, Checkbox, Input, Link, Spinner } from "@nextui-org/react";
// import NextLink from "next/link";
// import { useRouter } from "next/navigation";
// import { useForm, SubmitHandler } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { SignInSchemaType, signInSchema } from "@/lib/validation/signInSchema";
// import axios from "axios";
// import toast from "react-hot-toast";
// import Icon from "@/components/Icon";
// import { useTranslation } from "react-i18next";
// import { FcGoogle } from "react-icons/fc";
// import { useLocalizedRouter } from "@/hooks/useLocalizedRouter";
// import { loginSuccess } from "@/redux/authSlice";
// import { useDispatch } from "react-redux";
// import logo from "../../../assets/Logo.jpg";
// import Image from "next/image";
// import { getFcmToken } from "@/lib/firebaseClient";
// import { fcmTokenManager } from "@/lib/fcmTokenManager";

import LoginForm from "@/components/auth/LoginForm";

// const Page = () => {
//   const VAPID_KEY = process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY!;
//   const router = useRouter();
//   const { status } = useSession()
//   const { t, i18n } = useTranslation();
//   const { push } = useLocalizedRouter();
//   const dispatch = useDispatch()
//   const {
//     register,
//     reset,
//     formState: { errors, isSubmitting },
//     handleSubmit,
//   } = useForm<SignInSchemaType>({ resolver: zodResolver(signInSchema) });




// const onSubmitHandle: SubmitHandler<SignInSchemaType> = async (data) => {
//   try {
//     const res = await signIn("credentials", {
//       redirect: false,
//       email: data.email,
//       password: data.password,
//     });

//     if (res?.error) {
//       toast.error("Invalid credentials");
//       return;
//     }

//     toast.success("Login successful!");
//     reset();
//     push("/");

//     // Wait a bit for NextAuth to store session
//     setTimeout(async () => {
//       try {
//         // 1️⃣ Get session (so we can extract user info)
//         const sessionRes = await fetch("/api/auth/session");
//         const session = await sessionRes.json();
//         const user = session?.user;

//         // 2️⃣ Get FCM token from browser
//         const token = await getFcmToken(VAPID_KEY);

//         if (token && user) {
//           // Save token to backend
//           await fcmTokenManager.sendTokenToBackend({
//             userId: user.id,
//             token,
//             role: user.role || "USER",
//           });

//           // 3️⃣ Notify all admins about this login
//           await fetch("/api/send-notification", {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({
//               title: "New User Login",
//               body: `${user.name || "A user"} just logged in.`,
//               role: "ADMIN",
//             }),
//           });
//         }
//       } catch (err) {
//         console.error("⚠️ Error syncing FCM token or sending login notification:", err);
//       }
//     }, 1000);
//   } catch (error: any) {
//     toast.error(error.message);
//     console.error(error);
//   }
// };

//   if (status === "loading") {
//     return (
//       <div className="flex justify-center items-center min-h-[calc(100vh-75px)]">
//         <Spinner size="lg" />
//       </div>
//     )
//   }
//   return (
//     <main className="flex items-center justify-center min-h-[calc(100vh-75px)] px-0 md:px-10 py-0 md:py-10 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800">
//       <div className="w-full max-w-md bg-white dark:bg-content1 md:rounded-xl md:shadow-2xl md:p-7 p-4 transform transition-all duration-300 hover:shadow-2xl">
//         {/* Logo/Branding */}
//         <div className="flex flex-col gap-4 justify-start items-center md:mb-6 mb-3">
//             <Link href="/" aria-label="Home page">
//               <Image
//                 src={logo}
//                 alt="Logo"
//                 width={40}
//                 height={40}
//                 className="object-contain"
//               />
//             </Link> 
//           {/* Heading */}
//           <h1 className="md:text-2xl text-lg font-bold text-center text-gray-800 dark:text-white">
//             {t("welcomeToLapFarm")}
//           </h1>
//         </div>



//         {/* Form */}
//         <form
//           className="flex flex-col gap-5"
//           onSubmit={handleSubmit(onSubmitHandle)}
//           autoComplete="off"
//         >
//           <Input
//             type="email"
//             label={t("email")}
//             variant="bordered"
//             radius="md"
//             size="lg"
//             labelPlacement="outside"
//             placeholder={t("email")}
//             classNames={{
//               input: "text-md",
//               inputWrapper: "border-1 border-gray-300 dark:border-gray-600 hover:border-primary",
//             }}
//             {...register("email")}
//             validationState={errors.email ? "invalid" : "valid"}
//             color={errors.email ? "danger" : "default"}
//             errorMessage={errors.email && errors.email.message}
//           />

//           <Input
//             type="password"
//             label={t("password")}
//             variant="bordered"
//             radius="md"
//             size="lg"
//             labelPlacement="outside"
//             placeholder={t("password")}
//             classNames={{
//               input: "text-md",
//               inputWrapper: "border-1 border-gray-300 dark:border-gray-600 hover:border-primary",
//             }}
//             {...register("password")}
//             validationState={errors.password ? "invalid" : "valid"}
//             color={errors.password ? "danger" : "default"}
//             errorMessage={errors.password && errors.password.message}
//           />

//           <div className="flex justify-between items-center mt-2">
           
//             <Link href="/forgot-password" className="text-sm text-primary hover:text-emerald-700 transition-colors">
//               {t("forgotPassword")}
//             </Link>
//           </div>

//           <Button
//             radius="md"
//             size="lg"
//             type="submit"
//             className="w-full mt-2 bg-primary text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
//             isLoading={isSubmitting}
//             isDisabled={isSubmitting}
//           >
//             {isSubmitting ? t("loading") : t("signIn")}
//           </Button>
//         </form>

//         {/* Divider */}
//         <div className="relative flex items-center my-6">
//           <div className="flex-grow border-t border-gray-300 dark:border-gray-700"></div>
//           <span className="flex-shrink mx-4 text-gray-500 dark:text-gray-400 text-sm">{t("orContinueWith")}</span>
//           <div className="flex-grow border-t border-gray-300 dark:border-gray-700"></div>
//         </div>

//         {/* Google Sign In */}
//         <Button
//           size="lg"
//           variant="bordered"
//           className="w-full flex items-center justify-center border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
//           onClick={() => signIn("google", { callbackUrl: "/" })}
//         >
//           <FcGoogle className="w-5 h-5 mr-3" />
//           {t("signInWithGoogle")}
//         </Button>

//         {/* Signup Link */}
//         <p className="text-center mt-6 text-sm text-gray-600 dark:text-gray-400">
//           {t("dontHaveAccount")}{" "}
//           <Link
//             href="/signup"
//             as={NextLink}
//             className="text-primary font-medium hover:text-emerald-700 transition-colors"
//             prefetch
//           >
//             {t("createAccount")}
//           </Link>
//         </p>
//       </div>
//     </main>
//   );
// };

// export default Page;

