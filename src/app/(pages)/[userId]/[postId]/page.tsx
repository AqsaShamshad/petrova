"use client";

import PostArticle from "@/components/posts/PostArticle";
import UserProfileCard from "@/components/posts/UserProfileCard";
import { TPost } from "@/lib/types";
import axios from "axios";
import React from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Avatar,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Divider,
} from "@nextui-org/react";
import Link from "next/link";
import Footer from "@/components/Footer";
import { useAppDispatch } from "@/hooks/reduxHooks";
import { setProgress } from "@/redux/commonSlice";
import { useTranslation } from "react-i18next";

type TPostProp = {
  params: { postId: string };
};

const Page = ({ params }: TPostProp) => {
  const dispatch = useAppDispatch();
const {t} =useTranslation();
  const { data, isLoading, isError } = useQuery({
    queryKey: ["posts", params.postId],
    queryFn: async (): Promise<TPost> => {
      const { data } = await axios.get(`/api/posts/${params.postId}`);
      return data;
    },
    retry: 1,
    onSuccess: () => {
      dispatch(setProgress(100));
    },
  });

  if (isError) {
    dispatch(setProgress(100));
    throw new Error("Oops something went wrong.");
  }

  if (isLoading) {
    dispatch(setProgress(70));
    return (
      <div className="sm:h-[calc(100vh_-_100px)] h-[calc(100dvh_-_100px)] text-xl flex items-center justify-center">
        <div>{t("loading")}</div>
      </div>
    );
  }

  return (
    <>
      <main className="w-full max-w-[1440px] mx-auto px-3 md:px-8 lg:px-16 py-4 grid grid-cols-1 lg:grid-cols-12 gap-[20px] overflow-hidden">
        {/* === Main Content === */}
        <section className="col-span-12 lg:col-span-8 overflow-hidden">
          {data && Object.entries(data).length > 0 && (
            <PostArticle post={data} />
          )}
        </section>

        {/* === Sidebar === */}
        <aside className="col-span-12 lg:col-span-4 space-y-8 overflow-hidden">
          {data && Object.entries(data).length > 0 && (
            <>
              <UserProfileCard post={data} />

              <Card className="border" shadow="none" radius="sm">
                <CardHeader>
                  <h3 className="text-xl font-bold">
                   {t("moreFrom")}{" "}
                    <Link
                      href={`/${data.author.username}`}
                      className="text-primary "
                    >
                      {data.author.username}
                    </Link>
                  </h3>
                </CardHeader>
                <Divider />
                <CardBody className="px-0 pb-0">
                  {data.author.posts.map((post) => (
                    <div key={post.id}>
                      <Link
                        href={post.path}
                        className="p-4 flex items-start gap-3 group hover:bg-default-100 transition rounded-md"
                      >
                        <Avatar src={data.author.avatar} size="sm" />
                        <div className="flex-1 min-w-0">
                          <h5 className="font-medium group-hover:text-primary transition truncate">
                            {post.title}
                          </h5>
                          {/* <div className="flex flex-wrap gap-2 mt-2 text-default-500 text-xs">
                            <span>#Javascript</span>
                            <span>#React</span>
                            <span>#Next.js</span>
                            <span>#CSS</span>
                          </div> */}
                        </div>
                      </Link>
                      <Divider />
                    </div>
                  ))}
                </CardBody>
              </Card>
            </>
          )}
        </aside>
      </main>

      <Footer />
    </>
  );
};

export default Page;
