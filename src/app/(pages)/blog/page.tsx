"use client";

import RightAside from "@/components/RightAside";
import SideNav from "@/components/navbar/SideNav";
import PostCard from "@/components/posts/PostCard";
import { TPost } from "@/lib/types";
import { Button, Skeleton } from "@nextui-org/react";
import axios from "axios";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useAppDispatch, useAppSelector } from "@/hooks/reduxHooks";
import { setProgress } from "@/redux/commonSlice";
import { useInView } from "react-intersection-observer";
import React, { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { categories } from "@/utils/categories";
import Link from "next/link";
import SidebarManager from "@/components/layout/SidebarManager";

type PostWithTotalPage = {
  posts: TPost[];
  totalPages: number;
  currentPage: number;
};

export default function Home() {
  const { ref, inView } = useInView();
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const [filter, setFilter] = React.useState<"forYou" | "latest" | "trending">("forYou");
  const [showCategories, setShowCategories] = React.useState(false);
  const [selectedCategory, setSelectedCategory] = React.useState<string | null>(null);
  const searchQuery = useAppSelector((state) => state.search.query);

  const { data, isLoading, error, hasNextPage, fetchNextPage } = useInfiniteQuery({
    queryKey: ["posts", filter, selectedCategory, searchQuery],
    queryFn: async ({ pageParam = 1 }): Promise<PostWithTotalPage> => {
      const categoryQuery = selectedCategory ? `&category=${selectedCategory}` : "";
      const searchQueryParam = searchQuery ? `&search=${searchQuery}` : "";
      const { data } = await axios.get(`/api/posts?page=${pageParam}&filter=${filter}${categoryQuery}${searchQueryParam}`);
      return data;
    },
    getNextPageParam: (lastPage) => {
      return lastPage.currentPage < lastPage.totalPages
        ? lastPage.currentPage + 1
        : undefined;
    },
    onSuccess: () => {
      dispatch(setProgress(100));
    },
    refetchOnWindowFocus: false,
  });

  
  if (isLoading) {
    dispatch(setProgress(80));
  }

  useEffect(() => {
    if (inView) {
      fetchNextPage();
    }
  }, [inView, fetchNextPage]);

  return (
    <div className="lg:p-6 md:p-4 px-2 py-2">
      <div className="grid grid-cols-sm md:grid-cols-md lg:grid-cols-lg gap-4">
        <aside className="max-md:hidden relative">
          <SidebarManager  />
        </aside>
        <main>
          <header className="mb-4 flex gap-4 flex-wrap">
            <Button
              onClick={() => setFilter("forYou")}
              variant="light"
              className="px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200 transition duration-200 shadow-sm"
            >
              {t("forYou")}
            </Button>
            <Button
              onClick={() => setFilter("latest")}
              variant="light"
              className="px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200 transition duration-200 shadow-sm"
            >
              {t("latest")}
            </Button>
            {/* <Button
              onClick={() => setFilter("trending")}
              variant="light"
              className="px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200 transition duration-200 shadow-sm"
            >
              {t("trending")}
            </Button> */}

            {/* Category Hover Button */}
            <div
              className="relative"
              onMouseEnter={() => setShowCategories(true)}
              onMouseLeave={() => {
                timeoutRef.current = setTimeout(() => {
                  setShowCategories(false);
                }, 200);
              }}
            >
              <Button
                variant="light"
                className="px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200 transition duration-200 shadow-sm"
              >
                {t("categories")}
              </Button>

              {showCategories && (
                <div
                  className="absolute top-full left-0 mt-2 bg-white border border-green-200 rounded-xl shadow-xl w-[500px] z-50 p-3 animate-fade-in"
                  onMouseEnter={() => {
                    if (timeoutRef.current !== null) {
                      clearTimeout(timeoutRef.current);
                      timeoutRef.current = null;
                    }
                  }}                >
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {categories.map((cat) => (
                      <Link
                        key={cat.value}
                        href={`/category/${cat.value}`}
                        onClick={() => setShowCategories(false)}
                        className="cursor-pointer hover:bg-green-50 px-3 py-2 rounded-md text-sm text-green-800 flex items-center gap-2 transition-all"
                      >
                        <span>🌿</span>
                        <span>{cat.label}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>


          </header>

          {/* ===POST CARD SKELETON=== */}
          {isLoading && (
            <div className="w-full">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  className="p-2 mb-4 border rounded-md grid md:grid-cols-[1fr_200px] grid-cols-1 md:gap-8 gap-4"
                  key={index}
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex gap-4">
                      <div>
                        <Skeleton className="w-12 h-12 rounded-full" />
                      </div>
                      <div className="flex flex-col justify-between w-full">
                        <Skeleton className="w-10/12 h-4 rounded-md" />
                        <Skeleton className="w-full h-4 rounded-md" />
                      </div>
                    </div>
                    <div className="pt-6 flex flex-col gap-2">
                      <Skeleton className="rounded-md w-[85%] h-4" />
                      <Skeleton className="rounded-md w-full h-4" />
                      <Skeleton className="rounded-md w-[80%] h-4" />
                    </div>
                    <div className="grid grid-cols-4 gap-2 pt-4">
                      <Skeleton className="rounded-md w-full h-6" />
                      <Skeleton className="rounded-md w-full h-6" />
                      <Skeleton className="rounded-md w-full h-6" />
                      <Skeleton className="rounded-md w-full h-6" />
                    </div>
                  </div>
                  <div className="max-md:hidden">
                    <Skeleton className="rounded-md w-full h-full" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {data && data?.pages?.length > 0 ? (
            data.pages.map((page, index) => (
              <React.Fragment key={index}>
                {page.posts.map((blogPost) => (
                  <PostCard key={blogPost.id} post={blogPost} />
                ))}
              </React.Fragment>
             
            ))
          ) : (
            <div>{t("somethingWentWrong")}</div>
          )}

          <div className="py-4 flex items-center justify-center">
            {hasNextPage ? (
              <Button
                ref={ref}
                isDisabled={!hasNextPage}
                isLoading
                variant="light"
              >
                {t("loadingMore")}
              </Button>
            ) : (
              <div>{t("noMorePosts")}</div>
            )}
          </div>
        </main>
        <RightAside />
      </div>
    </div>
  );
}
