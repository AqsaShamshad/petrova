"use client";

import {
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  User,
} from "@nextui-org/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import Icon from "../Icon";
import { TPost } from "@/lib/types";
import axios from "axios";
import toast from "react-hot-toast";
import { useAppDispatch, useAppSelector } from "@/hooks/reduxHooks";
import { setProgress } from "@/redux/commonSlice";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

const PostCard = ({ post }: { post: TPost }) => {
  const dispatch = useAppDispatch();
  const { authStatus, user } = useAppSelector((state) => state.auth);
  const queryClient = useQueryClient();
const {t} =useTranslation();
  const savePostMutation = useMutation({
    mutationFn: (postID: string) =>
      axios.post("/api/posts/saved", { postID }),
    onSuccess: (data) => {
      toast.success(data.data.message);
      queryClient.invalidateQueries(["posts"]); // refetch posts
        queryClient.invalidateQueries(["posts", "saved"]); // Add this line

    },
    onError: (error: any) => {
      toast.error(error.message);
    },
  })
  return (
    <article className="mb-4 hover:scale-[1.005] transition-transform duration-200">
      <Card shadow="sm" radius="sm" className="border border-default-200/50">
        <CardHeader className="pb-0">
          <User
            as={Link}
            href={post.author.name}
            name={post.author.name}
            description={"@" + post.author.name}
            avatarProps={{
              src: `${post.author.avatar}`,
              size: "sm",
              className: "w-10 h-10"
            }}
            classNames={{
              name: "text-base font-semibold",
              description: "text-default-500"
            }}
          />
        </CardHeader>
        
        <CardBody className="py-3 px-4">
          <div className={`flex ${post.image ? 'flex-col md:flex-row' : 'flex-col'} gap-4`}>
            <div className={`${post.image ? 'md:flex-[2]' : 'w-full'}`}>
              <h3 className="text-xl md:text-2xl font-bold mb-2 line-clamp-2">
                <Link
                  href={`/${post.author.name}/${post.path}`}
                  className="hover:text-lightGreen transition-colors"
                >
                  {post.title}
                </Link>
              </h3>
              
            </div>
            
            {post.image && (
              <figure className={`${post.image ? 'md:flex-1' : 'w-full'} mt-2 md:mt-0`}>
                <Image
                  src={post.image}
                  width={200}
                  height={200}
                  alt="Post image"
                  className="rounded-lg object-cover w-full h-full aspect-video md:aspect-[4/2]"
                />
              </figure>
            )}
          </div>
        </CardBody>
        
        <CardFooter className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pt-0 px-4 pb-3">
          <div className="flex items-center gap-3 flex-wrap">
            <Button
              className="flex items-center gap-1.5 text-sm"
              variant="light"
              size="sm"
              as={Link}
              href={`/${post.author.name}/${post.path}#comments`}
            >
              <Icon name="message-circle" size={18} strokeWidth={1.5} />
              <span>
                {post._count.comments} 
                <span className="ml-1 hidden sm:inline">{t("comments")}</span>
              </span>
            </Button>
          </div>
          
          <div className="self-end sm:self-auto">
            <Button
              variant="light"
              isIconOnly
              size="sm"
              radius="full"
              className="text-default-600 hover:text-primary hover:bg-default-100/50"
              // onPress={() => handleSaveLetterPost(post.id)}
              onClick={() => {
                savePostMutation.mutate(post.id);
              }}
              
              isDisabled={!authStatus}
            >
              <Icon
                name="bookmark"
                size={20}
                strokeWidth={1.5}
                className={`transition-colors group-hover:fill-black ${
                  post.saved.some((id) => id.userId === user?.id) &&
                  post.saved.some((id) => id.postId === post.id)
                    ? "fill-black "
                    : "fill-none"
                }`}
              />
            </Button>
          </div>
        </CardFooter>
      </Card>
    </article>
  );
};

export default PostCard;