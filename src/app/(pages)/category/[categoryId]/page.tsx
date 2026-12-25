"use client";

import { Button, Skeleton, Chip, Image, Divider } from "@nextui-org/react";
import { useInfiniteQuery } from "@tanstack/react-query";
import axios from "axios";
import Link from "next/link";
import { useParams } from "next/navigation";
import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useInView } from "react-intersection-observer";
import PostCard from "@/components/posts/PostCard";
import RelatedCategories from "@/components/category/RelatedCategories";
import { TPost } from "@/lib/types";
import { categories } from "@/utils/categories";
import { useAppDispatch } from "@/hooks/reduxHooks";
import { setProgress } from "@/redux/commonSlice";

type PostWithTotalPage = {
    posts: TPost[];
    totalPages: number;
    currentPage: number;
};

export default function Category() {
    const { ref, inView } = useInView();
    const { t } = useTranslation();
    const dispatch = useAppDispatch();
    const params = useParams();
    const selectedCategory = params.categoryId as string;

    const {
        data,
        isLoading,
        error,
        hasNextPage,
        fetchNextPage,
        isFetchingNextPage,
    } = useInfiniteQuery({
        queryKey: ["posts", selectedCategory],
        queryFn: async ({ pageParam = 1 }): Promise<PostWithTotalPage> => {
            const categoryQuery = selectedCategory ? `&category=${selectedCategory}` : "";
            const { data } = await axios.get(`/api/posts?page=${pageParam}${categoryQuery}`);
            return data;
        },
        getNextPageParam: (lastPage) => {
            return lastPage.currentPage < lastPage.totalPages
                ? lastPage.currentPage + 1
                : undefined;
        },
        onSuccess: () => dispatch(setProgress(100)),
        refetchOnWindowFocus: false,
    });

    useEffect(() => {
        if (inView && hasNextPage) {
            fetchNextPage();
        }
    }, [inView, fetchNextPage, hasNextPage]);

    useEffect(() => {
        if (isLoading) {
            dispatch(setProgress(80));
        }
    }, [isLoading, dispatch]);

    const currentCategory = categories.find(cat => cat.value === selectedCategory);
    const allPosts = data?.pages.flatMap(page => page.posts) || [];
    const isEmpty = !isLoading && allPosts.length === 0;

    return (
        <div className="container mx-auto px-4 md:py-6 py-1 max-w-6xl">
            <div className="flex flex-col gap-6">
                {/* Category Header */}
                <div className="">
                    {currentCategory && (
                        <div className="flex flex-col md:gap-6 gap-3">
                            <div className="flex items-start flex-col">
                                <h1 className="text-3xl font-extrabold text-primary tracking-tight">
                                    {currentCategory.label}
                                </h1>
                            </div>
                            {/* Related categories section */}
                            <div className="transition-all duration-300 ease-in-out hover:scale-[1.01]">
                                <RelatedCategories currentCategory={selectedCategory} />
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="text-sm font-semibold text-default-700">
                                    {allPosts.length} {t("articles")}
                                </span>
                                <Divider className="flex-1" />
                            </div>
                        </div>
                    )}
                </div>

                {/* Content Area */}
                <div className="space-y-6">
                    {/* Loading State */}
                    {isLoading && (
                        <div className="grid gap-4">
                            {Array.from({ length: 4 }).map((_, index) => (
                                <div key={index} className="p-4 border rounded-lg shadow-sm bg-content1">
                                    <div className="flex gap-4">
                                        <Skeleton className="w-12 h-12 rounded-full" />
                                        <div className="flex-1 space-y-2">
                                            <Skeleton className="h-4 rounded-md w-3/4" />
                                            <Skeleton className="h-3 rounded-md w-1/2" />
                                        </div>
                                    </div>
                                    <div className="pt-4 space-y-2">
                                        <Skeleton className="h-5 rounded-md w-4/5" />
                                        <Skeleton className="h-4 rounded-md w-full" />
                                        <Skeleton className="h-4 rounded-md w-3/4" />
                                    </div>
                                    <div className="flex gap-2 pt-4">
                                        {Array.from({ length: 3 }).map((_, i) => (
                                            <Skeleton key={i} className="h-6 rounded-full w-20" />
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Empty State */}
                    {isEmpty && (
                        <div className="flex flex-col items-center justify-center py-12 bg-content1 rounded-xl">
                            <h3 className="text-2xl font-medium mb-2">{t("noPostsFound")}</h3>
                            <Link href="/">
                                <Button className="bg-primary text-white" variant="flat">
                                    {t("browseCategories")}
                                </Button>
                            </Link>
                        </div>
                    )}

                    {/* Posts List */}
                    {!isEmpty && (
                        <div className="grid gap-4">
                            {allPosts.map((blogPost) => (
                                <PostCard key={blogPost.id} post={blogPost} />
                            ))}
                        </div>
                    )}

                    {/* Load More Button */}
                    {hasNextPage && (
                        <div className="flex justify-center pt-4">
                            <Button
                                ref={ref}
                                isLoading={isFetchingNextPage}
                                variant="flat"
                                color="primary"
                                className="min-w-[150px]"
                                onClick={() => fetchNextPage()}
                            >
                                {isFetchingNextPage ? t("loading") : t("loadMore")}
                            </Button>
                        </div>
                    )}

                    {/* No More Posts */}
                    {!hasNextPage && allPosts.length > 0 && (
                        <div className="text-center py-6 text-default-500">
                            {t("noMorePosts")}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}