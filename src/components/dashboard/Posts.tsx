import {
  Button,
  Card,
  CardBody,
  CardFooter,
  Chip,
  Select,
  SelectItem,
  useDisclosure,
} from "@nextui-org/react";

import React, { useState } from "react";
import Link from "next/link";

import Icon from "../Icon";
import DeletePostModal from "../posts/DeletePostModal";
import { TDashboard } from "@/lib/types";

import moment from "moment";
import { setFilterPost } from "@/redux/dashboardSlice";
import { useAppDispatch } from "@/hooks/reduxHooks";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { useLocalizedRouter } from "@/hooks/useLocalizedRouter";

type TDeletePayloadProp = {
  path: string;
  id: string;
};

const DashboardPosts = ({ dashboardData }: { dashboardData: TDashboard }) => {
  const router = useRouter();

  const dispatch = useAppDispatch();
 const { t , i18n} =useTranslation();
    const isUrdu = i18n.language === 'ur';
  const { push } = useLocalizedRouter();

  const [deletePostPayload, setDeletePostPayload] =
    useState<TDeletePayloadProp>({ id: "", path: "" });

  const { isOpen, onOpenChange, onClose, onOpen } = useDisclosure();

  const handleDelete = (postId: string, postPath: string) => {
    const deletePayload = {
      path: postPath,
      id: postId,
    };
    setDeletePostPayload(deletePayload);
    onOpen();
  };

  const handleChangeSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    dispatch(setFilterPost(value));
  };

  return (
    <>
      {dashboardData.posts.length > 0 ? (
        <div className=""  dir={isUrdu ? 'rtl' : 'ltr'}>
          <div className="flex justify-between items-center py-4">
            <h3 className="text-2xl font-semibold">{t("posts")}</h3>
            <div>
              <Select
                items={PostSort}
                placeholder="Apply Filter"
                aria-label="Sort parent"
                radius="sm"
                fullWidth
                size="sm"
                className="min-w-[200px]"
                defaultSelectedKeys={["recently_created"]}
                onChange={handleChangeSelect}
              >
                {(sort) => (
                  <SelectItem aria-label={sort.label} key={sort.value}>
                    {t(sort.label)}
                  </SelectItem>
                )}
              </Select>
            </div>
          </div>
          <div className="border rounded-md">
            {dashboardData.posts.map((post) => (
              <div
                key={post.id}
                className="grid md:grid-cols-[60%_20%_20%] grid-cols-2 border-b p-4 hover:bg-default-50 items-center"
              >
                <div className="max-md:col-span-2">
                  <h2 className="text-xl font-bold leading-none pb-2 text-primary-600">
                    <Link href={`/${dashboardData.username}/${post.path}`}>
                      {post.title}
                    </Link>
                  </h2>
                  <p className="text-default-600">
                    <span className="font-bold mr-2">{t("published")}:</span>
                    <span>
                      {moment(post.createdAt, moment.ISO_8601).format("MMM DD")}
                    </span>
                  </p>
                </div>
                {post.type === "DRAFT" ? (
                  <Chip radius="sm" color="warning" variant="flat">
                    {post.type}
                  </Chip>
                ) : (
                  <div className="flex gap-2 items-center text-sm">
                    <span className="flex gap-1">
                      <Icon name="heart" strokeWidth={1.25} size={20} />0
                    </span>
                    <span className="flex gap-1">
                      <Icon
                        name="message-circle"
                        strokeWidth={1.25}
                        size={20}
                      />
                      {post._count.comments +
                        post.comments.reduce(
                          (acu, reply) => acu + reply._count.replies,
                          0
                        )}
                    </span>
                    <span className="flex gap-1">
                      <Icon name="eye" strokeWidth={1.25} size={20} />
                      {post.views}
                    </span>
                  </div>
                )}
                <div className="justify-self-end">
                  <Button
                    size="sm"
                    variant="light"
                    onPress={() =>
                      push(
                        `/${dashboardData.username}/${post.path}/edit`
                      )
                    }
                  >
                    {t("edit")}
                  </Button>
                  <Button
                    size="sm"
                    variant="light"
                    color="danger"
                    onClick={() => handleDelete(post.id, post.path)}
                  >
                    {t("delete")}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <Card radius="sm" shadow="none" className="border"  dir={isUrdu ? 'rtl' : 'ltr'}>
          <CardBody className="text-xl font-medium text-center flex justify-center">
           {t("writeFirstPost")}
          </CardBody>
          <CardFooter className="justify-center">
            <Button radius="sm" className="bg-primary text-white" as={Link} href="/new">
             {t("managePostsMessage")}
            </Button>
          </CardFooter>
        </Card>
      )}

      {/* ===DELETE POST MODAL=== */}
      <DeletePostModal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        onClose={onClose}
        post={deletePostPayload}
        type="dashboard"
      />
    </>
  );
};

export default DashboardPosts;

const PostSort = [
  {
    label: "recentlyCreated",
    value: "recently_created",
  },
  {
    label: "mostViews",
    value: "most_views",
  },
  {
    label: "mostComments",
    value: "most_comments",
  },
  {
    label: "mostReactions",
    value: "most_reactions",
  },
  {
    label: "published",
    value: "PUBLISHED",
  },
  {
    label: "draft",
    value: "DRAFT",
  },
];
