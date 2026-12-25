"use client";
import Select, { SingleValue } from "react-select";
import React, { useCallback, useEffect, useRef, useState } from "react";
import axios from "axios";
import { useForm, SubmitHandler } from "react-hook-form";
import toast from "react-hot-toast";
import TextareaAutosize from "react-textarea-autosize";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import Icon from "../Icon";
import EditorJS from "@editorjs/editorjs";
import { convertImageToBase64 } from "@/utils/convertImageTobase64";
import { TPost } from "@/lib/types";
import { useTranslation } from "react-i18next";
import { useLocalizedRouter } from "@/hooks/useLocalizedRouter";
import { Button } from "@nextui-org/react";
import { categories } from "@/utils/categories";

type TForm = {
  title: string;
  image: Blob | MediaSource | null;
  postType: "DRAFT" | "PUBLISHED";
  category: string;
};
type OptionType = {
  value: string;
  label: string;
};

const Editor = ({ post }: { post: TPost | null }) => {
  const router = useRouter();
  const params = useParams();

  const {
    register,
    handleSubmit,
    reset,
    resetField,
    setValue,
    watch,
    formState: { isSubmitting, errors },
  } = useForm<TForm>({
    defaultValues: {
      title: post?.title,
      image: null,
      postType: post?.type || "DRAFT"
    }
  });

  const postType = watch("postType");
  const [imageFile, setImageFile] = useState<string | null>(post?.image || null);
  const [isMounted, setIsMounted] = useState(false);
  const [isImageUploading, setIsImageUploading] = useState(false);
  const ref = useRef<EditorJS | undefined>(undefined);
  const { push } = useLocalizedRouter();

  const { t, i18n } = useTranslation();

  useEffect(() => {
    if (errors.title) {
      toast.error("Title can't be empty!");
    }
  }, [errors.title]);

  const handleRemoveImage = () => {
    setImageFile(null);
    resetField("image");
    // Clear the file input value
    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
    if (fileInput) fileInput.value = '';
  };

  const onSubmitHandler: SubmitHandler<TForm> = async (data) => {
    try {
      const blocks = await ref.current?.save();

      const payload = {
        title: data.title,
        content: blocks,
        image: imageFile,
        type: data.postType,
        category: data.category,
        ...(params.postId && {
          postId: post?.id,
          userId: post?.author.id,
        }),
      };

      if (params.postId) {
        const res = await axios.patch(`/api/posts/${post?.path}`, payload);
        toast.success(res.data.message);
        push(`/dashboard`);
      } else {
        const res = await axios.post("/api/posts", payload);
        toast.success(res.data.message);
        if (data.postType === "DRAFT") {
          push(`/dashboard`);
        } else {
          push(
            `/${res.data.newPost.author.username}/${res.data.newPost.path}`
          );
        }
      }

      if (!params.postId) {
        reset();
        setImageFile(null);
        ref?.current?.clear();
      }
    } catch (error: any) {
      if (error.response) {
        toast.error(error.response.data.message);
      } else {
        toast.error(error.message);
      }
      console.log(error);
    }
  };

  const handleImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      setIsImageUploading(true);
      const file = e.target.files?.[0];
      if (!file) return;

      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image size should be less than 5MB");
        return;
      }

      const convertedImage = await convertImageToBase64(file) as string;
      setImageFile(convertedImage);
    } catch (error) {
      toast.error("Failed to upload image");
    } finally {
      setIsImageUploading(false);
    }
  };

  const initEditor = useCallback(async () => {
    const EditorJS = (await import("@editorjs/editorjs")).default;
    const Header = (await import("@editorjs/header")).default;
    const Table = (await import("@editorjs/table")).default;
    const Embed = (await import("@editorjs/embed")).default;
    const List = (await import("@editorjs/list")).default;
    const Code = (await import("@editorjs/code")).default;
    const LinkTool = (await import("@editorjs/link")).default;
    const InlineCode = (await import("@editorjs/inline-code")).default;
    const Quote = (await import("@editorjs/quote")).default;
    const Raw = (await import("@editorjs/raw")).default;
    const CheckList = (await import("@editorjs/checklist")).default;

    if (!ref.current) {
      const editor = new EditorJS({
        holder: "editor",
        placeholder: t("content"),
        inlineToolbar: true,
        data: post?.content,
        tools: {
          header: Header,
          list: List,
          checkList: CheckList,
          embed: Embed,
          linkTool: LinkTool,
          inlineCode: InlineCode,
          table: Table,
          quote: Quote,
          code: Code,
          raw: Raw,
        },
        onReady: () => {
          ref.current = editor;
        },
      });
    }
  }, [post]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsMounted(true);
    }
  }, []);

  useEffect(() => {
    if (isMounted) {
      initEditor();

      return () => {
        ref.current?.destroy();
        ref.current = undefined;
      };
    }
  }, [isMounted, initEditor]);

  const options: OptionType[] = categories?.map((c) => ({
    value: c.value,
    label: c.label,
  }));

  return (
    <form onSubmit={handleSubmit(onSubmitHandler)} className="h-full flex flex-col">
      <nav className="bg-lightWhite dark:bg-gray-900 shadow-sm flex justify-between px-4 py-3 items-center sticky top-0 z-10">
        <Button
          radius="sm"
          variant="light"
          aria-label="Back button"
          onPress={() => router.back()}
          className="min-w-0 px-2"
        >
          <Icon name="chevron-left" size={20} />
          <span className="sr-only md:not-sr-only md:ml-1">{t("back")}</span>
        </Button>

        {post && post.type === "PUBLISHED" ? (
          <Button
            variant="light"
            color="primary"
            radius="sm"
            type="submit"
            isDisabled={postType === "PUBLISHED" && isSubmitting}
            isLoading={postType === "PUBLISHED" && isSubmitting}
            onClick={() => setValue("postType", "PUBLISHED")}
            className="min-w-0 px-4"
          >
            {postType === "PUBLISHED" && isSubmitting ? "Saving..." : "Save changes"}
          </Button>
        ) : (
          <div className="flex items-center gap-2">
            <Button
              variant="light"
              // color="primary"
              radius="sm"
              type="submit"
              isDisabled={postType === "DRAFT" && isSubmitting}
              isLoading={postType === "DRAFT" && isSubmitting}
              onClick={() => setValue("postType", "DRAFT")}
              className="min-w-0 px-3 text-primary text-sm md:text-base"
            >
              {postType === "DRAFT" && isSubmitting ? t("saving") : t("draft")}
            </Button>
            <Button
              // color="primary"
              radius="sm"
              type="submit"
              isDisabled={postType === "PUBLISHED" && isSubmitting}
              isLoading={postType === "PUBLISHED" && isSubmitting}
              onClick={() => setValue("postType", "PUBLISHED")}
              className="min-w-0 px-3 text-sm md:text-base bg-primary text-white"
            >
              {postType === "PUBLISHED" && isSubmitting ? t("publishing") : t("publish")}
            </Button>
          </div>
        )}
      </nav>

      <div className="flex-1 overflow-y-auto px-4 pb-8">
        <div className="max-w-[650px] mx-auto">
          <div className="mb-6">
            {!imageFile ? (
              <div className="relative border-2 border-dashed rounded-lg p-6 text-center hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                <label className="cursor-pointer flex flex-col items-center">
                  <Icon name="upload" size={24} className="mb-2 text-gray-400" />
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                    {t("clickToUploadCover")}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    {...register("image")}
                    onChange={handleImage}
                    className="hidden"
                  />
                </label>
                {isImageUploading && (
                  <div className="absolute inset-0 bg-black bg-opacity-10 flex items-center justify-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
                  </div>
                )}
              </div>
            ) : (
              <div className="relative w-full h-[200px] sm:h-[300px] rounded-lg overflow-hidden shadow-md">
                <Button
                  isIconOnly
                  size="sm"
                  variant="light"
                  className="absolute top-2 right-2 bg-white/80 hover:bg-white z-10"
                  onClick={handleRemoveImage}
                >
                  <Icon name="x" size={18} />
                </Button>
                <Image
                  src={imageFile}
                  alt="Post cover"
                  fill
                  className="object-cover"
                  unoptimized={imageFile.startsWith('data:image')}
                />
              </div>
            )}
          </div>
          <div className="mb-6">
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t("selectCategory") || "Select Category"}
              </label>
              <div className="rounded-md shadow-sm border border-gray-300 dark:border-gray-700 focus-within:ring-1 focus-within:ring-green-500">
                <Select
                  options={options}
                  onChange={(selected: SingleValue<OptionType>) => {
                    setValue("category", selected?.value ?? "");
                  }}
                  placeholder={t("chooseCategory") || "Choose a category..."}
                  defaultValue={options.find((opt) => opt.value === post?.category)}
                  styles={{
                    control: (base) => ({
                      ...base,
                      backgroundColor: 'transparent',
                      border: 'none',
                      boxShadow: 'none',
                      padding: '2px 4px',
                    }),
                    placeholder: (base) => ({
                      ...base,
                      color: '#9CA3AF', // Tailwind gray-400
                    }),
                    singleValue: (base) => ({
                      ...base,
                      color: '#111827', // Tailwind gray-900
                    }),
                    menu: (base) => ({
                      ...base,
                      zIndex: 10,
                    }),
                  }}
                />
              </div>
            </div>


          </div>
          <TextareaAutosize
            {...register("title", { required: true })}
            aria-label="Post Title"
            placeholder={t("postTitle")}
            className="text-xl md:text-2xl lg:text-3xl w-full font-bold outline-none text-gray-900 dark:text-white bg-transparent resize-none mb-6 placeholder-gray-400"
            style={{ lineHeight: 1.2 }}
          />

          <div
            id="editor"
            className="prose dark:prose-invert max-w-full prose-h2:text-2xl prose-h3:text-xl prose-h4:text-lg prose-p:text-base prose-li:mt-0 prose-li:leading-relaxed  prose-p:leading-relaxed prose-li:marker:text-gray-400"
          />
        </div>
      </div>
    </form>
  );
};

export default Editor;