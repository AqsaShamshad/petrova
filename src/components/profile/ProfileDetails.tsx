"use client";

import { TUser } from "@/lib/types";
import { Avatar, Button, useDisclosure } from "@nextui-org/react";
import React from "react";

import Icon from "../Icon";
import AuthModal from "../AuthModal";

import { useAppDispatch, useAppSelector } from "@/hooks/reduxHooks";
import { setMoreInfo } from "@/redux/userSlice";

import toast from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import moment from "moment";
import { useTranslation } from "react-i18next";

const ProfileDetails = ({ user }: { user: TUser }) => {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { moreInfo } = useAppSelector((state) => state.user);
  const queryClient = useQueryClient();

  const { mutate, isLoading } = useMutation({
    mutationFn: async (userData: { userId: string }) => {
      try {
        const { data } = await axios.post("/api/users/follow", {
          userId: userData.userId,
        });
        return data;
      } catch (error: any) {
        throw new Error(
          error?.response?.data?.message || "Something went wrong"
        );
      }
    },

    onSuccess: (data: any) => {
      toast.success(data.message);
      queryClient.invalidateQueries({ queryKey: ["me"] });
    },

    onError: (error: any) => {
      toast.error(error.message);
    },
  });


  return (
    <section className="md:w-[80%] w-[95%] m-auto md:pt-16 pt-12">
      <div className="bg-neutral-white rounded-xl shadow-lg p-6 md:p-8 transition-all hover:shadow-xl">
        {/* Header: Avatar + Name */}
        <div className="flex items-center gap-6 md:gap-8">
          <Avatar
            src={user.avatar}
            className="lg:h-28 lg:w-28 md:h-24 md:w-24 h-20 w-20 outline-4 outline-neutral-white outline-offset-0 relative -mt-12"
            name={user.name}
          />
          <div className="flex-1">
            <h1 className="lg:text-3xl md:text-2xl text-xl font-bold text-neutral-charcoal">
              {user.name}
            </h1>
            <p className="text-neutral-gray text-sm">@{user.username}</p>
          </div>

          <Button
            variant="bordered"
            color="primary"
            radius="md"
            onClick={() => mutate({ userId: user.id })}
            className="hidden md:flex"
            disabled={isLoading} 
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
             {t("processing")}
              </span>
            ) : (
              t("follow")
            )}
          </Button>

        </div>

        {/* Bio */}
        <p className="text-neutral-charcoal text-md md:text-lg mt-4 md:mt-6">
          {user.bio}
        </p>

        {/* Stats */}
        <div className="flex gap-6 mt-4 text-neutral-charcoal font-medium">
          <div className="flex items-center gap-1">
            <p className="text-lg font-semibold text-primary">{user.followingIDs.length}</p>
            <span className="text-sm text-neutral-gray">{t("following")}</span>
          </div>
          <div className="flex items-center gap-1">
            <p className="text-lg font-semibold text-primary">{user.followerIDs.length}</p>
            <span className="text-sm text-neutral-gray">{t("followers")}</span>
          </div>
        </div>

        {/* Joined Date */}
        <div className="flex items-center gap-2 text-neutral-gray text-sm mt-3">
          <Icon name="cake" className="text-accent-yellow" />
          <span>
            {t("joinedOn")} {moment(user.createdAt).format("LL")}
          </span>
        </div>

        {/* Mobile More Info Button */}
        {!moreInfo && (
          <Button
            variant="flat"
            color="secondary"
            fullWidth
            radius="md"
            size="md"
            className="mt-6 md:hidden"
            onClick={() => dispatch(setMoreInfo(true))}
          >
            {t("moreInfoAbout")} @{user.username}
          </Button>
        )}
      </div>

      <AuthModal isOpen={isOpen} onOpenChange={onOpenChange} />
    </section>
  );
};

export default ProfileDetails;
