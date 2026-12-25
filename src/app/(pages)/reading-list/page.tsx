"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { TSavedPost } from "@/lib/types";
import {
  Button,
  Card,
  CardBody,
  CardFooter,
  Divider,
  User,
} from "@nextui-org/react";
import Link from "next/link";
import Icon from "@/components/Icon";
import { useTranslation } from "react-i18next";

const ReadingListPage = () => {
  const { t ,i18n} = useTranslation();

  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery(["posts", "saved"], {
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
      }
    }
  );

  const handleToggleSave = (postId: string) => {
    toggleSaveMutation.mutate(postId);
  };

  if (isLoading) return <p className="text-center mt-10">{t("loading")}</p>;

  return (
    <section className="max-w-5xl mx-auto px-4 lg:py-12 py-1">
      <h1 className="lg:text-3xl text-2xl font-extrabold text-center md:mb-10 mb-3 text-primary">
        📚 {t("myReadingList")}
      </h1>

      {data && data.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.map((saved) => (
            <Card
              key={saved.id}
              radius="lg"
              shadow="md"
              className="transition-all hover:shadow-xl hover:-translate-y-1 border border-gray-200"
            >
              <CardBody className="p-5 space-y-3">
                <Link
                  className="text-lg font-semibold text-primary hover:underline line-clamp-2"
                  href={`/${saved?.post?.author.username}/${saved?.post?.path}`}
                >
                  {saved?.post?.title}
                </Link>
                <Divider />
                <div className="flex items-center justify-between">
                  <User
                    name={saved?.post?.author?.name}
                    description={"@" + saved?.post?.author?.username}
                    avatarProps={{
                      src: saved?.post?.author.avatar,
                    }}
                    as={Link}
                    href={`/${saved?.post?.author?.username}`}
                    className="text-sm"
                  />
                  <Button
                    isIconOnly
                    variant="light"
                    size="sm"
                    onPress={() => handleToggleSave(saved.postId)}
                    isLoading={
                      toggleSaveMutation.isLoading &&
                      toggleSaveMutation.variables === saved.postId
                    }
                  >
                    <Icon name="bookmark" strokeWidth={1.25} fill="black" />
                  </Button>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-lightWhite rounded-xl shadow-md mt-10">
          <h2 className="text-2xl font-semibold text-primary mb-2">
           {t('noReadingList')}
            
          </h2>
          <p className="text-gray-500">
           {t("readDescription")}
          </p>
        </div>
      )}

    </section>
  );
};

export default ReadingListPage;