"use client";

import { useAppSelector } from "@/hooks/reduxHooks";
import { TPost, TUser } from "@/lib/types";
import {
  Avatar,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  useDisclosure,
  Tooltip,
  Skeleton
} from "@nextui-org/react";
import axios from "axios";
import Link from "next/link";
import React, { useState } from "react";
import toast from "react-hot-toast";
import AuthModal from "../AuthModal";
import { useQueryClient } from "@tanstack/react-query";
import Icon from "../Icon";
import { useTranslation } from "react-i18next";

const UserProfileCard = ({ post }: { post: TPost }) => {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const { user, authStatus } = useAppSelector((state) => state.auth);
  const queryClient = useQueryClient();
  const [isLoading, setIsLoading] = useState(false);
  const { t } = useTranslation();
  
  const [optimisticFollowerIDs, setOptimisticFollowerIDs] = useState(
    post.author.followerIDs
  );
  
  const handleFollow = async () => {
    if (!authStatus) {
      onOpen();
      return;
    }
    
    if (!user) return;
    
    setIsLoading(true);
    
    const wasFollowing = optimisticFollowerIDs.includes(user.id);
    let newFollowerIDs: string[];
    
    if (wasFollowing) {
      newFollowerIDs = optimisticFollowerIDs.filter(id => id !== user.id);
    } else {
      newFollowerIDs = [...optimisticFollowerIDs, user.id];
    }
    
    setOptimisticFollowerIDs(newFollowerIDs);
    
    try {
      const { data } = await axios.post(`/api/users/follow`, {
        userId: post.author.id,
      });
      
      queryClient.setQueryData(["posts", post.path], (oldData: any) => {
        if (!oldData) return oldData;
        
        return {
          ...oldData,
          author: {
            ...oldData.author,
            followerIDs: newFollowerIDs,
          }
        };
      });
      
      queryClient.invalidateQueries(["posts", post.path]);
      
      toast.success(data.message);
    } catch (error: any) {
      setOptimisticFollowerIDs(post.author.followerIDs);
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const isFollowing = user && optimisticFollowerIDs.includes(user.id);
  const isCurrentUser = user?.id === post.author.id;
  const followerCount = optimisticFollowerIDs.length;

  return (
    <div className="w-full">
      <Card className="border border-default-100 dark:border-default-200 shadow-sm hover:shadow-md transition-shadow">
        <CardHeader className="justify-between p-4 sm:p-5">
          <Link
            href={`/${post.author.username}`}
            className="flex gap-3 sm:gap-5 items-center flex-1 min-w-0"
          >
            <Avatar
              radius="full"
              size="md"
              src={post.author.avatar}
              className="flex-shrink-0"
              fallback={
                <Icon name="user" className="text-default-500" size={20} />
              }
            />
            <div className="flex flex-col gap-1 items-start justify-center min-w-0">
              <h4 className="font-semibold leading-none text-default-800 truncate max-w-full">
                {post.author.name}
              </h4>
              <h5 className="text-small tracking-tight text-default-500 truncate max-w-full">
                @{post.author.username}
              </h5>
            </div>
          </Link>

          {!isCurrentUser && (
            <Button
              radius="sm"
              size="sm"
              variant={isFollowing ? "bordered" : "solid"}
              onPress={handleFollow}
              isLoading={isLoading}
              isDisabled={isLoading}
              startContent={
                !isLoading && (
                  isFollowing ? (
                    <Icon name="user-check" size={14} />
                  ) : (
                    <Icon name="user-plus" size={14} />
                  )
                )
              }
              className={`flex-shrink-0 transition-all duration-200
                ${isFollowing
                  ? "border-primary text-primary hover:bg-primary/10"
                  : "bg-primary text-white hover:bg-primary/90"}
              `}
            >
              <span className="hidden sm:inline">
                {isFollowing ? t('following') : t("follow")}
              </span>
            </Button>
          )}
        </CardHeader>

        <CardBody className="px-4 sm:px-5 py-2">
          {post.author.bio && (
            <p className="text-small text-default-600 mb-2 line-clamp-3">
              {post.author.bio}
            </p>
          )}
          {post.author.site && (
            <Tooltip content={post.author.site} placement="bottom">
              <Link
                href={post.author.site}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-primary text-small"
              >
                <Icon name="link" size={12} />
                <span className="truncate max-w-[180px]">
                  {post.author.site.replace(/(^\w+:|^)\/\//, '')}
                </span>
              </Link>
            </Tooltip>
          )}
        </CardBody>

        <CardFooter className="gap-4 px-4 sm:px-5 py-3 bg-default-50 dark:bg-default-100 rounded-b-lg">
          <div className="flex gap-1 items-center">
            <p className="font-semibold text-default-600 text-small">
              {post.author.followingIDs.length}
            </p>
            <p className="text-default-500 text-small">{t('following')}</p>
          </div>
          <div className="flex gap-1 items-center">
            <p className="font-semibold text-default-600 text-small">
              {followerCount}
            </p>
            <p className="text-default-500 text-small">{t("followers")}</p>
          </div>
        </CardFooter>
      </Card>

      <AuthModal isOpen={isOpen} onOpenChange={onOpenChange} />
    </div>
  );
};

export default UserProfileCard;