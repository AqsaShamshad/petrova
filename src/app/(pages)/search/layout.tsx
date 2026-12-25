"use client";
import Loading from "@/components/Loading";
import SearchInput from "@/components/search/SearchInput";
import { useTranslation } from "react-i18next";

import useQueryString from "@/hooks/useQueryString";

import {
  FILTER_COMMENTS,
  FILTER_MY_POSTS_ONLY,
  FILTER_PEOPLE,
  FILTER_POSTS,
  FILTER_TAGS,
} from "@/utils/constants";

import { Button } from "@nextui-org/react";
import { usePathname } from "next/navigation";
import React, { Suspense } from "react";
import { useLocalizedRouter } from "@/hooks/useLocalizedRouter";
import { useSession } from "next-auth/react";
const SearchLayout = ({ children }: { children: React.ReactNode }) => {

  const { data: session, status } = useSession(); 
  const pathname = usePathname();
  const { createQueryString } = useQueryString();
  const { push } = useLocalizedRouter();
  const searchFilter = new URLSearchParams(window.location.search).get("filter");
  const searchQuery = new URLSearchParams(window.location.search).get("q");
  const { t } = useTranslation();

  return (
    <main className="md:p-6 p-2">
      <div className="max-md:hidden pb-6">
        <h1 className="text-3xl font-bold ">
          {t("searchResultsFor")}: {searchQuery}
        </h1>
      </div>
      <div className="md:hidden pb-4">
        <SearchInput />
      </div>
      <div className="grid md:grid-cols-[25%_1fr] grid-cols-1 gap-4">
        <aside>
          <ul className="flex md:flex-col gap-3 max-md:flex-nowrap overflow-x-auto">
            {filters.map((filter) => (
              <Button
                key={filter.label}
                variant={
                  !searchFilter && filter.value === "Posts"
                    ? "flat"
                    : searchFilter === filter.value
                      ? "flat"
                      : "light"
                }
                fullWidth
                radius="sm"
                value={filter.value}
                className="md:justify-start"
                onPress={() =>
                  push(
                    `${pathname}?${createQueryString("filter", filter.value)}`
                  )
                }
              >
                {t(filter.label)}
              </Button>
            ))}

            {status === "authenticated" && (
              <Button
                variant={
                  searchFilter === FILTER_MY_POSTS_ONLY ? "flat" : "light"
                }
                fullWidth
                radius="sm"
                value={FILTER_MY_POSTS_ONLY}
                className="justify-start"
                onPress={() =>
                  push(
                    `${pathname}?${createQueryString(
                      "filter",
                      FILTER_MY_POSTS_ONLY
                    )}`
                  )
                }
              >
                {t("myPostsOnly")}
              </Button>
            )}
          </ul>
        </aside>
        <Suspense fallback={<Loading />}>{children}</Suspense>
      </div>
    </main>
  );
};

export default SearchLayout;

const filters = [
  { label: "posts", value: FILTER_POSTS },
  { label: "people", value: FILTER_PEOPLE },
  { label: "tags", value: FILTER_TAGS },
  { label: "comments", value: FILTER_COMMENTS },
];
