"use client";

import { useAppSelector } from "@/hooks/reduxHooks";
import { Avatar, Button, useDisclosure, Spinner } from "@nextui-org/react";
import Link from "next/link";
import React, { useState } from "react";
import axios from "axios";
import { TComment, TPost } from "@/lib/types";
import { useQuery } from "@tanstack/react-query";
import Icon from "../Icon";
import AddComment from "./AddComment";
import AddReply from "./AddReply";
import CommentCard from "./CommentCard";
import AuthModal from "../AuthModal";
import { useTranslation } from "react-i18next";

const Comments = ({ post }: { post: TPost }) => {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const { user } = useAppSelector((state) => state.auth);
  const [openReplyInput, setOpenReplyInput] = useState("");
  const [extendReplies, setExtendReplies] = useState("");

  const {t} =useTranslation();
  const { data: comments, isLoading, isError } = useQuery({
    queryKey: ["comments", post.path],
    queryFn: async (): Promise<TComment[]> => {
      try {
        const { data } = await axios.get(`/api/comment?postId=${post.id}`);
        return data;
      } catch (error: any) {
        throw new Error(error.response?.data?.message || "Failed to fetch comments");
      }
    },
    enabled: !!post.id,
  });

  const handleReplyInput = (commentId: string) => {
    if (!user) {
      onOpen();
    } else {
      setOpenReplyInput((prev) => (prev === commentId ? "" : commentId));
      setExtendReplies((prev) => (prev === commentId ? "" : commentId));
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-8">
        <Spinner size="lg" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center py-8 text-danger">
       {t("failedToLoadComments")}
      </div>
    );
  }

  return (
    <section className="max-w-3xl mx-auto" id="comments">
      {/* Comment Header */}
      <div className="flex items-center justify-between mb-6">
        <h4 className="text-2xl font-bold text-foreground">
          {t("comments")} : ({post._count.comments})
        </h4>
      </div>

      {/* Add Comment Section */}
      <div className="mb-8">
        <AddComment post={post} />
      </div>

      {/* Comments List */}
      <div className="space-y-6">
        {comments && comments.length > 0 ? (
          comments.map((comment) => (
            <div 
              className="flex gap-4 pb-6 border-b border-default-100 last:border-b-0" 
              key={comment.id}
            >
              {/* Avatar */}
              <Avatar
                as={Link}
                href={`/${comment.author.username}`}
                src={comment.author.avatar}
                name={comment.author.name}
                className="w-10 h-10 flex-shrink-0"
              />

              {/* Comment Content */}
              <div className="flex-1 min-w-0">
                {/* Comment Card */}
                <CommentCard
                  data={comment}
                  type="comment"
                  postPath={post.path}
                />

                {/* Comment Actions */}
                <div className="flex items-center gap-2 mt-2">
                  <Button
                    variant="light"
                    size="sm"
                    startContent={<Icon name="heart" size={18} />}
                    className="text-default-500 hover:text-danger"
                  >
                    <span className="hidden sm:inline">{t("like")}</span>
                  </Button>
                  <Button
                    variant="light"
                    size="sm"
                    onClick={() => handleReplyInput(comment.id)}
                    startContent={<Icon name="message-square" size={18} />}
                    className="text-default-500 hover:text-primary"
                  >
                    <span className="hidden sm:inline">{t("reply")}</span>
                  </Button>
                </div>

                {/* Replies Section */}
                {comment._count.replies > 0 && (
                  <div className="mt-3">
                    {extendReplies !== comment.id ? (
                      <Button
                        variant="light"
                        size="sm"
                        className="text-primary hover:underline"
                        onClick={() => setExtendReplies(comment.id)}
                        startContent={
                          <Icon name="chevron-down" size={16} className="text-primary" />
                        }
                      >
                        {comment._count.replies} {comment._count.replies === 1 ? t("reply") : 'Replies'}
                      </Button>
                    ) : (
                      <div className="space-y-4 mt-4 pl-4 border-l-2 border-default-100">
                        {comment.replies.map((reply) => (
                          <div key={reply.id} className="flex gap-4">
                            <Avatar
                              as={Link}
                              href={`/${reply.author.username}`}
                              src={reply.author.avatar}
                              name={reply.author.name}
                              className="w-8 h-8 flex-shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <CommentCard
                                data={reply}
                                type="reply"
                                postPath={post.path}
                              />
                            </div>
                          </div>
                        ))}
                        <Button
                          variant="light"
                          size="sm"
                          onClick={() => setExtendReplies("")}
                          className="text-primary"
                          startContent={
                            <Icon name="chevron-up" size={16} className="text-primary" />
                          }
                        >
                         {t("hideReplies")}
                        </Button>
                      </div>
                    )}
                  </div>
                )}

                {/* Reply Input */}
                {openReplyInput === comment.id && (
                  <div className="mt-4">
                    <AddReply
                      user={user}
                      commentId={comment.id}
                      postPath={post.path}
                      // onSuccess={() => {
                      //   setOpenReplyInput("");
                      //   setExtendReplies(comment.id);
                      // }}
                    />
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-default-500">
            {t("noCommentsYet")}
          </div>
        )}
      </div>

      <AuthModal isOpen={isOpen} onOpenChange={onOpenChange} />
    </section>
  );
};

export default Comments;