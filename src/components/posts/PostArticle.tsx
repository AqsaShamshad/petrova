"use client";

import { TPost } from "@/lib/types";
import { Button, ButtonGroup, User, useDisclosure } from "@nextui-org/react";
import Link from "next/link";
import Image from "next/image";
import React from "react";
import Comments from "../comments/Comments";
import Blocks from "editorjs-blocks-react-renderer";
import moment from "moment";
import { useAppSelector } from "@/hooks/reduxHooks";
import DeletePostModal from "./DeletePostModal";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";

const PostArticle = ({ post }: { post: TPost }) => {
  const router = useRouter();
  const { isOpen, onOpenChange, onOpen, onClose } = useDisclosure();
  const { user } = useAppSelector((state) => state.auth);
  const { t, i18n } = useTranslation();
  
  // Check if the current language is Urdu (assuming 'ur' is the language code for Urdu)
  const isUrdu = i18n.language === 'ur';
  
  return (
    <>
      <article className="pb-4 px-1 md:px-8 lg:px-16" dir={isUrdu ? 'rtl' : 'ltr'}>
        <header>
          {post.image && (
            <figure className="w-full mb-6 rounded-xl overflow-hidden">
              <Image
                src={post.image}
                width={1200}
                height={600}
                className="w-full h-auto object-cover aspect-[4/2] rounded-xl"
                alt={post.title}
                priority
              />
            </figure>
          )}
          <div className={`flex flex-col sm:flex-row justify-between items-start gap-3 sm:gap-4 ${isUrdu ? 'text-right' : ''}`}>
            <User
              name={post.author.name}
              as={Link}
              href={`/${post.author.username}`}
              description={
                <div className="text-default-500 text-xs sm:text-sm">
                  <span className="hidden sm:inline"> {t("postedOn")}</span>
                  {moment(post.createdAt).format("MMM D")} •{" "}
                  {moment(post.createdAt).fromNow()}
                </div>
              }
              avatarProps={{
                src: post.author.avatar,
                size: "sm",
                className: "w-9 h-9 sm:w-10 sm:h-10"
              }}
              className="transition-opacity hover:opacity-80"
            />
          </div>

          <h1 className="md:mb-6 mb-4 md:mt-6 mt-4 scroll-m-20 text-xl md:text-2xl lg:text-3xl font-extrabold tracking-tight leading-tight text-gray-900 dark:text-white">
            {post.title}
          </h1>
        </header>

        <div className={`prose prose-lg max-w-none dark:prose-invert ${isUrdu ? 'text-right' : ''}`}>
          <Blocks
            data={post.content}
            renderers={{
              checkList: Checklist,
            }}
          />
        </div>
      </article>

      <hr className="my-10 border-gray-300 dark:border-gray-700" />

      <Comments post={post} />

      {/* ===DELETE MODAL=== */}
      <DeletePostModal
        isOpen={isOpen}
        onClose={onClose}
        onOpenChange={onOpenChange}
        post={post}
        type="single post"
      />
    </>
  );
};

export default PostArticle;

// Custom checklist renderer with improved style
const Checklist = ({ data, className = "my-2" }: any) => {
  return (
    <div className={`space-y-2 ${className}`}>
      {data?.items.map((item: any, i: number) => (
        <label
          key={i}
          className={`flex items-center gap-2 text-base ${item.checked ? "line-through text-gray-500" : "text-gray-800"
            }`}
        >
          <input
            type="checkbox"
            checked={item.checked}
            readOnly
            className="accent-lightGreen w-4 h-4"
          />
          {item.text}
        </label>
      ))}
    </div>
  );
};
