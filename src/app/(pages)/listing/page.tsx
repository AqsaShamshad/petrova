"use client";

import DashboardPosts from "@/components/dashboard/Posts";
import { TDashboard } from "@/lib/types";

import { useAppDispatch, useAppSelector } from "@/hooks/reduxHooks";
import { setDashBoardData } from "@/redux/dashboardSlice";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";
import { useTranslation } from "react-i18next";

const Listing = () => {
  const [data, setData] = useState<TDashboard | null>(null);

  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { filterPost } = useAppSelector((state) => state.dashboard);
 const { t ,i18n } = useTranslation();

   const isUrdu = i18n.language === 'ur';
  const postData = useQuery(["dashboard", user?.username], {
    queryFn: async (): Promise<TDashboard> => {
      const { data } = await axios.get(`/api/dashboard`);
      return data;
    },
    onSuccess: (fetchedData) => {
      setData(fetchedData);
      dispatch(setDashBoardData(fetchedData));
    },
  });

  const postDataWithFilter = useQuery(["dashboard", filterPost], {
    queryFn: async (): Promise<TDashboard> => {
      const { data } = await axios.get(`/api/dashboard?filter=${filterPost}`);
      return data;
    },
    enabled: !!filterPost,
    onSuccess: (fetchedData) => {
      setData(fetchedData);
      dispatch(setDashBoardData(fetchedData));
    },
  });

  if (postData.isLoading) {
    return (
      <div className="h-[calc(100dvh_-_150px)] flex items-center justify-center">
      {t("loading")}
      </div>
    );
  }
  return (
    <section className="min-h-[calc(100dvh_-_150px)] flex items-center justify-center" dir={isUrdu ? 'rtl' : 'ltr'}>
      {data !== null && Object.entries(data).length > 0 ? (
        <DashboardPosts dashboardData={data} />
      ) : (
        <div className="text-center p-6 rounded-xl bg-lightWhite shadow-md">
          <h2 className="text-2xl font-semibold text-primary mb-2">{t("noListings")}</h2>
          <p className="text-gray-500">{t("noPostsMessage")}</p>
        </div>
      )}
    </section>
  );
  
};

export default Listing;
