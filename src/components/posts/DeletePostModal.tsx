"use client";

import { useTranslation } from "react-i18next";
import { useAppSelector } from "@/hooks/reduxHooks";
import { TPost } from "@/lib/types";
import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@nextui-org/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useRouter } from "next/navigation";
import React from "react";
import toast from "react-hot-toast";
import { useLocalizedRouter } from "@/hooks/useLocalizedRouter";

type TDeletePostModalProp = {
  isOpen: boolean;
  onOpenChange: () => void;
  onClose: () => void;
  post: { path: string; id: string };
  type: "single post" | "dashboard";
};

const DeletePostModal = ({
  isOpen,
  onOpenChange,
  onClose,
  post,
  type,
}: TDeletePostModalProp) => {
  const router = useRouter();

  const { user } = useAppSelector((state) => state.auth);
  const { t } =useTranslation();
  const queryClient = useQueryClient();
  const { push } = useLocalizedRouter();

  const deletePost = async () => {
    const { data } = await axios.delete(
      `/api/posts/${post.path}?id=${post.id}`
    );
    return data;
  };

  const { mutate, isLoading } = useMutation(deletePost, {
    onSuccess: (data) => {
      toast.success(data.message);
      console.log(data);
      onClose();
      if (type === "dashboard") {
        queryClient.invalidateQueries(["dashboard", user?.username]);
      } else {
        push("/");
      }
    },
    onError: (data: any) => {
      toast.error(data.message);
      console.log(data);
    },
  });

  return (
    <>
      <Modal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        placement="center"
        radius="sm"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>{t("deletePostConfirmTitle")}</ModalHeader>
              <ModalBody>
                <p>{t("deletePostConfirmBody")}</p>
              </ModalBody>
              <ModalFooter>
                <Button
                  color="danger"
                  onPress={() => mutate()}
                  radius="sm"
                  isDisabled={isLoading}
                  isLoading={isLoading}
                >
                  {isLoading ? t("deletePostDeleting") : t("deletePostYes")}
                </Button>
                <Button onPress={onClose} radius="sm">
                  {t("deletePostCancel")}
                </Button>
              </ModalFooter>

            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
};

export default DeletePostModal;
