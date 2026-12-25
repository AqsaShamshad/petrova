"use client";

import Icon from "@/components/Icon";
import PostCard from "@/components/posts/PostCard";
import ProfileDetails from "@/components/profile/ProfileDetails";
import { useAppSelector } from "@/hooks/reduxHooks";
import { TUser } from "@/lib/types";
import axios from "axios";
import clsx from "clsx";
import React from "react";
import { useQuery } from "@tanstack/react-query";
import { notFound } from "next/navigation";
import { useTranslation } from "react-i18next";

const Page = ({ params }: { params: { userId: string } }) => {
  const { moreInfo } = useAppSelector((state) => state.user);
  const { t } = useTranslation();

  const { data, isLoading, isError } = useQuery(["user", params.userId], {
    queryFn: async (): Promise<TUser | null> => {
      try {
        const { data } = await axios.get(`/api/users/${params.userId}`);
        return data;
      } catch (error: any) {
        console.log(error);
        notFound();
      }
    },
    retry: 1,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center sm:h-[calc(100vh_-_100px)] h-[calc(100dvh_-_100px)]">
        {t("loading")}
      </div>
    );
  }

  if (isError) {
    notFound();
  }

  return (
    <>
      {data && Object.entries(data).length > 0 && (
        <main className="bg-lightWhite">
          <ProfileDetails user={data} />
          <section className="py-3 grid grid-cols-1 md:grid-cols-[250px_1fr] md:w-[80%] m-auto gap-4">
            {/* Sidebar */}
            <aside>
              <div
                className={clsx(
                  moreInfo ? "max-md:grid" : "max-md:hidden",
                  "bg-neutral-white rounded-md p-4 md:grid gap-4 text-neutral-charcoal shadow-lg hover:shadow-xl transition-shadow duration-300"
                )}
              >
                <div className="flex items-center gap-3">
                  <span className="text-primary">
                    <Icon strokeWidth={1.25} name="newspaper" />
                  </span>
                  <span className="font-medium text-neutral-charcoal">
                    {data.posts.length} {t("postsPublished")}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-accent-teal">
                    <Icon strokeWidth={1.25} name="message-circle" />
                  </span>
                  <span className="font-medium text-neutral-charcoal">
                    {data.comment.length} {t("commentsWritten")}
                  </span>
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <div className="px-2 md:px-0 space-y-4">
              {data.posts.length > 0 ? (
                data.posts.map((post) => <PostCard post={post} key={post.id} />)
              ) : (
                <div className="p-4 rounded-md bg-neutral-white text-neutral-gray text-center shadow-md">
                  {t("noPostsYet", { username: data.username })}
                </div>
              )}
            </div>
          </section>

        </main>
      )}
    </>
  );
};

export default Page;
