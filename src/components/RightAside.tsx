"use client";

import {
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Divider,
  Skeleton,
  User,
} from "@nextui-org/react";
import React from "react";
import Icon from "./Icon";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { TSavedPost } from "@/lib/types";
import Link from "next/link";
import { useAppSelector } from "@/hooks/reduxHooks";
import { useTranslation } from "react-i18next";
import { useSession } from "next-auth/react";

const RightAside = () => {
  // const { authStatus } = useAppSelector((state) => state.auth);
  const { data: session, status } = useSession();

  const { t, i18n } = useTranslation();

  const isUrdu = i18n.language === 'ur';
  const queryClient = useQueryClient();
  const { data } = useQuery(["posts", "saved"], {
    queryFn: async (): Promise<TSavedPost[]> => {
      const { data } = await axios.get("/api/posts/saved");
      return data;
    },
  });
  const toggleSaveMutation = useMutation(
    (postId: string) => axios.post("/api/posts/saved", { postID: postId }),
    {
      onMutate: async (postId) => {
        await queryClient.cancelQueries(["posts", "saved"]);

        const previousSavedPosts = queryClient.getQueryData<TSavedPost[]>(["posts", "saved"]);

        if (previousSavedPosts) {
          queryClient.setQueryData<TSavedPost[]>(
            ["posts", "saved"],
            previousSavedPosts.filter(savedPost => savedPost.postId !== postId)
          );
        }

        return { previousSavedPosts };
      },
      onError: (err, postId, context) => {
        if (context?.previousSavedPosts) {
          queryClient.setQueryData(["posts", "saved"], context.previousSavedPosts);
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries(["posts", "saved"]);
          queryClient.invalidateQueries(["posts"]); // Add this line

      }
    }
  );

  const handleToggleSave = (postId: string) => {
    toggleSaveMutation.mutate(postId);
  };
  return (
    <aside className="hidden lg:block w-[300px] space-y-6 sticky top-20" dir={isUrdu ? 'rtl' : 'ltr'}>
      {!session ? (
        <Card shadow="sm" radius="sm" className="border">
          <CardHeader className="text-lg font-bold">
            {status === "loading" ? (
              <Skeleton className="h-6 w-3/4 rounded-md" />
            ) : (
              t("joinCommunity")
            )}
          </CardHeader>

          <CardBody className="text-sm text-gray-600">
            {status === "loading" ? (
              <Skeleton className="h-4 w-full rounded-md" />
            ) : (
              t("yourGoTo")
            )}
          </CardBody>

          <CardFooter className="flex-col gap-3">
            {status === "loading" ? (
              <>
                <Skeleton className="h-10 w-full rounded-md" />
                <Skeleton className="h-10 w-full rounded-md" />
              </>
            ) : (
              <>
                <Button
                  as={Link}
                  href="/signup"
                  variant="solid"
                  fullWidth
                  radius="sm"
                  className="bg-primary text-white"
                >
                  {t("createAccount")}
                </Button>
                <Button
                  as={Link}
                  href="/signin"
                  variant="flat"
                  color="default"
                  fullWidth
                  radius="sm"
                >
                  {t("signIn")}
                </Button>
              </>
            )}
          </CardFooter>
        </Card>

      ) : (
        <>
          {/* Logged In User’s Reading List */}
          <div>
            <h4 className="text-lg font-semibold text-gray-800 pb-2">
              {t("myReadingList")}
            </h4>
            {data && data.length > 0 ? (
              <>
                {data.slice(0, 2).map((saved) => (
                  <Card
                    key={saved.id}
                    radius="sm"
                    shadow="sm"
                    className="border hover:shadow-md transition-shadow mb-3"
                  >
                    <CardBody className="p-3">
                      <Link
                        className="font-medium text-sm text-lightGreen hover:underline"
                        href={`/${saved?.post?.author.username}/${saved?.post?.path}`}
                      >
                        {saved?.post?.title}
                      </Link>
                    </CardBody>
                    <Divider />
                    <CardFooter className="px-3 py-2 flex justify-between items-center">
                      <User
                        name={saved?.post?.author?.name}
                        description={"@" + saved?.post?.author?.username}
                        avatarProps={{
                          src: saved?.post?.author.avatar,
                        }}
                        as={Link}
                        href={`/${saved?.post?.author.username}`}
                        className="text-sm"
                      />
                      <Button
                        isIconOnly
                        variant="light"
                        size="sm"
                        onPress={() => {
                          // Always use the direct postId from TSavedPost
                          handleToggleSave(saved.postId);
                        }}
                        isLoading={
                          toggleSaveMutation.isLoading &&
                          toggleSaveMutation.variables === saved.postId
                        }
                      >
                        <Icon name="bookmark" strokeWidth={1.25} fill="black" />
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
                <div className="flex justify-center mt-2">
                  <Button
                    as={Link}
                    href="/reading-list"
                    //  variant="ghost"
                    className="bg-primary hover:bg-primary  border-none text-white p-3 h-10 font-normal text-sm rounded-md"
                    size="sm"
                    radius="sm"
                  >
                    {t("seeMore")}
                  </Button>
                </div>
              </>
            ) : (
              <p className="text-sm text-gray-500">{t("nosaved")}</p>
            )}
          </div>
        </>
      )}

      {/* Footer Card */}
      <Card shadow="sm" radius="sm" className="border p-3">
        <CardHeader className="text-base p-0 text-center font-semibold text-gray-800">
          {t("welcomeToLapFarm")}
        </CardHeader>
        <CardBody className="text-sm text-start p-0  text-gray-600">
          {t("lapFarmDescription")}
        </CardBody>
        <CardFooter className="text-xs p-0 pt-2 text-gray-400">
          {t("copyright")}
        </CardFooter>
      </Card>
    </aside>
  );
};

export default RightAside;
