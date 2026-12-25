"use client";

import Icon from "@/components/Icon";
import { useTranslation } from "react-i18next";
import {
  TEditProfileType,
  editProfileData,
} from "@/lib/validation/editProfileSchema";
import { convertImageToBase64 } from "@/utils/convertImageTobase64";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  Avatar,
  Button,
  Input,
  Textarea,
  Card,
  CardBody,
  CardHeader,
} from "@nextui-org/react";
import { useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import Link from "next/link";
import React, { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import toast from "react-hot-toast";
import { useSession } from "next-auth/react";

const SettingPage = () => {
  const { data: session, status, update } = useSession();
  const user = session?.user;

  const [convertedImage, setConvertedImage] = useState<any>();
  const queryClient = useQueryClient();
  const { t } = useTranslation();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<TEditProfileType>({
    resolver: zodResolver(editProfileData),
    defaultValues: {
      name: user?.name ?? undefined,
      username: user?.username ?? undefined,
      email: user?.email ?? undefined,
      bio: user?.bio ?? undefined,
      site: user?.site ?? undefined,
    },
  });

  if (status === "loading") {
    return null;
  }

  if (!user) {
    return null;
  }

  const onSubmitHandler: SubmitHandler<TEditProfileType> = async (data) => {
    try {
      data.file = convertedImage;

      const res = await axios.put("/api/users/me", data);

      await queryClient.invalidateQueries(["me"]);

      // 🔥 sync NextAuth session
      await update({
        name: res.data.user?.name,
        username: res.data.user?.username,
        avatar: res.data.user?.avatar,
      });

      toast.success(res.data.message);
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message ?? error.message
      );
    }
  };

  const handleImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image size should be less than 2MB");
      return;
    }

    const convertedImage = await convertImageToBase64(file);
    setConvertedImage(convertedImage);
  };

  const removeImage = () => {
    setValue("file", undefined);
    setConvertedImage(null);
  };

  return (
    <section className="max-w-3xl mx-auto md:px-4 px-0">
      <div className="mb-3">
        <h1 className="text-2xl md:text-3xl font-bold text-primary transition-colors">
          <Link href={`/${user?.username}`} className="flex items-center gap-2">
            <Icon name="settings" className="text-current" />
            <span>{t("accountSettings")}</span>
          </Link>
        </h1>
        <p className="text-default-500 ">{t("manageProfile")}</p>
      </div>

      <form onSubmit={handleSubmit(onSubmitHandler)}>
        {/* Profile Section */}
        <Card className="mb-6 shadow-sm border border-default-200">
          <CardHeader className="px-6 py-4 border-b border-default-200">
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <Icon name="user" size={20} />
              {t("profileInfo")}
            </h3>
          </CardHeader>
          <CardBody className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                {...register("name")}
                label={t("fullName")}
                placeholder={t("enterFullName")}
                type="text"
                radius="sm"
                variant="bordered"
                labelPlacement="outside"
                isInvalid={!!errors.name}
                errorMessage={errors.name?.message}
                startContent={
                  <Icon
                    name="user"
                    className="text-default-400"
                    size={18}
                  />
                }
              />

              <Input
                {...register("email")}
                label={t("emailAddress")}
                type="email"
                radius="sm"
                variant="bordered"
                labelPlacement="outside"
                placeholder={t("enterEmail")}
                isInvalid={!!errors.email}
                errorMessage={errors.email?.message}
                startContent={
                  <Icon
                    name="mail"
                    className="text-default-400"
                    size={18}
                  />
                }
              />
            </div>

            <div className="mt-6">
              <Input
                {...register("username")}
                type="text"
                radius="sm"
                variant="bordered"
                labelPlacement="outside"
                label={t("username")}
                placeholder={t("chooseUsername")}
                isInvalid={!!errors.username}
                errorMessage={errors.username?.message}
                startContent={<span className="text-default-400">@</span>}
              />
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-default-600 mb-2">
                {t("profilePicture")}
              </label>

              <div className="flex flex-row items-center gap-6">
                <div className="relative">
                  <Avatar
                    name={user?.name ?? undefined}
                    src={convertedImage ?? user?.avatar ?? undefined}
                    size="sm"
                    className="w-12 h-12"
                    alt={user?.name ?? undefined}
                  />

                  {convertedImage && (
                    <Button
                      variant="flat"
                      className="absolute -top-2 -right-2 z-10"
                      isIconOnly
                      size="sm"
                      color="danger"
                      onClick={removeImage}
                    >
                      <Icon name="x" size={16} />
                    </Button>
                  )}
                </div>

                <div className="flex-1 w-full">
                  <label className="flex flex-col items-center justify-center w-full p-4 border-2 border-dashed border-default-300 rounded-lg cursor-pointer hover:bg-default-50 transition-colors">
                    <div className="flex flex-col items-center justify-center">
                      <Icon
                        name="upload"
                        className="text-default-400 mb-2"
                        size={24}
                      />
                      <p className="text-sm text-default-500 text-center">
                        <span className="font-semibold text-primary">
                          {t("clickToUpload")}
                        </span>{" "}
                        {t("orDragDrop")}
                      </p>
                      <p className="text-xs text-default-400 mt-1">
                        {t("imageSizeError")}
                      </p>
                    </div>

                    <Input
                      {...register("file")}
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={handleImage}
                    />
                  </label>
                </div>
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Additional Info */}
        <Card className="mb-6 shadow-sm border border-default-200">
          <CardHeader className="px-6 py-4 border-b border-default-200">
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <Icon name="info" size={20} />
              {t("additionalInfo")}
            </h3>
          </CardHeader>

          <CardBody className="p-6">
            <div className="space-y-6">
              <Input
                {...register("site")}
                label={t("websiteUrl")}
                placeholder={t("enterWebsite")}
                description={t("websiteNote")}
                variant="bordered"
                labelPlacement="outside"
                type="url"
                radius="sm"
                startContent={
                  <Icon
                    name="link"
                    className="text-default-400"
                    size={18}
                  />
                }
              />

              <Textarea
                {...register("bio")}
                label={t("bio")}
                placeholder={t("bioPlaceholder")}
                description={t("bioNote")}
                variant="bordered"
                radius="sm"
                minRows={3}
                maxRows={5}
              />
            </div>
          </CardBody>
        </Card>

        <div className="flex justify-center">
          <Button
            type="submit"
            radius="sm"
            size="lg"
            className="min-w-[200px] bg-primary text-white"
            isLoading={isSubmitting}
            isDisabled={isSubmitting}
            startContent={!isSubmitting && <Icon name="save" size={18} />}
          >
            {isSubmitting ? t("saving") : t("saveChanges")}
          </Button>
        </div>
      </form>
    </section>
  );
};

export default SettingPage;
