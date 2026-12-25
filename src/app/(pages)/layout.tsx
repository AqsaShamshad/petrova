"use client";

import Loading from "@/components/Loading";
import { useSession } from "next-auth/react";
import React, { Suspense } from "react";

const HomeLayout = ({ children }: { children: React.ReactNode }) => {
  const { status } = useSession();

  if (status === "loading") {
    return <Loading />;
  }

  return (
    <Suspense fallback={<Loading />}>
      {children}
    </Suspense>
  );
};

export default HomeLayout;
