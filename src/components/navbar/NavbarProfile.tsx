"use client";

import {
  Avatar,
  Button,
  Divider,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownSection,
  DropdownTrigger,
  Modal,
  ModalContent,
  ModalFooter,
  ModalHeader,
  NavbarContent,
  NavbarItem,
  useDisclosure,
} from "@nextui-org/react";
import React, { useRef, useState } from "react";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import Icon from "../Icon";
import { LanguageSwitcher } from "../LanguageSwitcher";
import { useTranslation } from "react-i18next";

const NavbarProfile = () => {
  const { isOpen, onOpen, onOpenChange } = useDisclosure(); // modal control
  const { t } = useTranslation();
  const { data: session } = useSession();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const user = session?.user;

  const [dropdownOpen, setDropdownOpen] = useState(false);

const filteredLinks = profileLinks
  .filter((link) => {
    if (link.id === "dashboard" && (user?.role === "USER" || user?.role === "DOCTOR_PENDING")) return false;

    if (
      link.id === "create_post" &&
      user?.role !== "ADMIN" 
    )
      return false;

    return true;
  })
  .map((link) => {
    if (link.id === "dashboard") {
      if (user?.role === "ADMIN") return { ...link, path: "/admin" };
      if (user?.role === "DOCTOR") return { ...link, path: "/doctor" };
      if (user?.role === "SELLER") return { ...link, path: "/seller" };
    }
    return link;
  });


  const logoutHandle = async () => {
    setIsLoggingOut(true);
    await signOut({ callbackUrl: "/" });
    setIsLoggingOut(false);
  };

  const handleLogoutClick = () => {
    setDropdownOpen(false);

    setTimeout(() => {
      const ev = new KeyboardEvent("keydown", { key: "Escape", code: "Escape", keyCode: 27, which: 27 });
      document.dispatchEvent(ev);
    }, 30);

    setTimeout(() => {
      onOpen();
    }, 120);
  };

  return (
    <>
      <NavbarContent as="div" justify="end">
        {/* Mobile search */}
        {/* <NavbarItem className="md:hidden">
          <Button
            as={Link}
            href={"/search"}
            variant="light"
            color="default"
            radius="sm"
            isIconOnly
          >
            <Icon name="search" strokeWidth={1.25} />
          </Button>
        </NavbarItem> */}

        {/* Language Switcher */}
        <NavbarItem className="group">
          <LanguageSwitcher />
        </NavbarItem>

        {/* Writer-only button */}
        <NavbarItem className="group max-md:hidden">
          {user?.role === "ADMIN" && (
            <Button
              as={Link}
              href={"/new"}
              className="border-1.5 border-primary bg-white hover:bg-primary text-primary hover:text-white group-hover:underline"
              radius="sm"
            >
              {t("writePost")}
            </Button>
          )}
        </NavbarItem>

        {/* Avatar dropdown */}
        {/* NOTE: Passing isOpen & onOpenChange makes Dropdown controlled when supported by NextUI */}
        <Dropdown isOpen={dropdownOpen} onOpenChange={setDropdownOpen} placement="bottom-end">
          <DropdownTrigger>
            <Avatar
              as="button"
              className="transition-transform"
              color="secondary"
              name={user?.name ?? ""}
              src={user?.image ?? ""}
            />
          </DropdownTrigger>

          <DropdownMenu aria-label="Profile Actions" variant="flat">
            <DropdownSection aria-label="Profile" showDivider>
              <DropdownItem key="profile" className="h-14 gap-2 group">
                <Link
                  className="group-hover:underline"
                  href={user?.username ? `/${user.username}` : "/"}
                >
                  <p className="font-semibold">{user?.name}</p>
                  <p className="text-gray-400">@{user?.username}</p>
                </Link>
              </DropdownItem>
            </DropdownSection>

            <DropdownSection aria-label="Profile Links" showDivider>
              {filteredLinks.map((dropdown) => (
                <DropdownItem key={dropdown.id} className="group" color="success">
                  <Link href={dropdown.path} className="group-hover:underline">
                    {t(dropdown.label)}
                  </Link>
                </DropdownItem>
              ))}
            </DropdownSection>

            {/* Logout item uses the handler that closes dropdown then opens modal */}
            <DropdownItem key="logout" color="danger" onClick={handleLogoutClick}>
              {t("logOut")}
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </NavbarContent>

      {/* === Logout Modal === */}
      <Modal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        radius="sm"
        backdrop="blur"
        placement="center"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>{t("areYouSureLogout")}</ModalHeader>
              <Divider />
              <ModalFooter>
                <Button
                  color="danger"
                  radius="sm"
                  onPress={logoutHandle}
                  className="hover:opacity-100 opacity-80"
                  isLoading={isLoggingOut}
                >
                  {t("logOut")}
                </Button>
                <Button
                  radius="sm"
                  onPress={onClose}
                  className="hover:opacity-100 opacity-80"
                  isDisabled={isLoggingOut}
                >
                  {t("cancel")}
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
};

export default NavbarProfile;

const profileLinks = [
  { id: "dashboard", label: "dashboard", path: "/dashboard" },
  { id: "create_post", label: "createPost", path: "/new" },
  { id: "reading-list", label: "readingList", path: "/reading-list" },
  { id: "setting", label: "settings", path: "/setting" },
];
