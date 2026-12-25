"use client";

import Loading from "@/components/Loading";
import Count from "@/components/dashboard/Count";
import DashboardFilter from "@/components/dashboard/Filter";
import { useTranslation } from "react-i18next";

import { useParams } from "next/navigation";
import React, { Suspense } from "react";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const params = useParams();
  const { t } =useTranslation();
  return (
    <main className="p-6">
      <h1 className="text-4xl font-bold mb-4">
        {t("dashboard")} {params.filter ? ">>" + params.filter : null}
      </h1>
      <Count />
      <div className="grid lg:grid-cols-[250px_1fr] md:grid-cols-[200px_1fr] grid-cols-1 gap-4">
        <DashboardFilter />
        <Suspense fallback={<Loading />}>{children}</Suspense>
      </div>
    </main>
  );
};

export default DashboardLayout;
