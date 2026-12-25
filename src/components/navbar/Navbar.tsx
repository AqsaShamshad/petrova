"use client";
import { signIn, useSession } from "next-auth/react";
import React, { useState } from "react";
import {
  Button,
  Navbar as NavbarContainer,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
} from "@nextui-org/react";
import Link from "next/link";
import Image from "next/image";
import logo from "../../assets/Logo.jpg";
import NavbarProfile from "./NavbarProfile";
import SearchInput from "../search/SearchInput";
import LoadingBar from "react-top-loading-bar";
import { setProgress } from "@/redux/commonSlice";
import { useAppDispatch, useAppSelector } from "@/hooks/reduxHooks";
import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "../LanguageSwitcher";
import Icon from "../Icon";
import { navLinks } from "./SideNav";
import SidebarManager from "../layout/SidebarManager";

const Navbar = () => {
  const dispatch = useAppDispatch();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useTranslation();
  const { progress } = useAppSelector((state) => state.common);
  // const { user } = useAppSelector((state) => state.auth);
  const { data: session, status } = useSession();

  const filteredLinks = navLinks.filter((link) => {
    if (link.label === "listings" && session?.user?.role !== "ADMIN" && session?.user?.role !== "DOCTOR") return false;
    return true
  })

  return (
    <>
      <LoadingBar
        color="#f11946"
        progress={progress}
        onLoaderFinished={() => dispatch(setProgress(0))}
      />

      <NavbarContainer
        isBordered
        isBlurred
        onMenuOpenChange={setIsMenuOpen}
        isMenuOpen={isMenuOpen}
        maxWidth="full"
        classNames={{ wrapper: "max-md:px-2" }}
      >
        {/* === Left Side === */}
        <NavbarContent>
          <NavbarMenuToggle
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            className="sm:hidden w-4 h-4"
          />
          <Link href="/" aria-label="Home page">
            <Image
              src={logo}
              alt="Logo"
              width={40}
              height={40}
              className="object-contain"
            />
          </Link>
          {/* <div className="max-md:hidden">
            <SearchInput />
          </div> */}
        </NavbarContent>

        <NavbarContent className="hidden md:flex gap-8" justify="center">
          <NavbarItem>
            <Link href="/about-us" className="text-gray-700 hover:text-green-600">
              {t("about")}
            </Link>
          </NavbarItem>
          <NavbarItem>
            <Link href="/blog" className="text-gray-700 hover:text-green-600">
              {t("blog")}
            </Link>
          </NavbarItem>
          {/* <NavbarItem>
            <Link href="/doctor-signup" className="text-gray-700 hover:text-green-600">
              {t("joinasdoctor")}
            </Link>
          </NavbarItem> */}
          {session?.user?.role !== "USER" && session?.user?.role !== "DOCTOR" && (
            <NavbarItem>
              <Link href="/doctor-signup" className="text-gray-700 hover:text-green-600">
                {t("joinasdoctor")}
              </Link>
            </NavbarItem>
          )}
           {session?.user?.role !== "USER"  && (
            <NavbarItem>
              <Link href="/seller-signup" className="text-gray-700 hover:text-green-600">
                {t("joinasseller")}
              </Link>
            </NavbarItem>
          )}

        </NavbarContent>
        {status === "loading" ? (
          <NavbarContent className="gap-4" justify="end">
            <div className="w-24 h-10 bg-gray-200 rounded animate-pulse" />
          </NavbarContent>
        ) : status === "authenticated" ? (
          <NavbarProfile />
        ) : (
          <NavbarContent className="md:gap-4 gap-1" justify="end">
            <NavbarItem className="md:hidden">
              {/* <Button
                as={Link}
                href={"/search"}
                variant="light"
                color="default"
                radius="sm"
                isIconOnly
              >
                <Icon name="search" strokeWidth={1.25} />
              </Button> */}
            </NavbarItem>
            <NavbarItem>
              <LanguageSwitcher />
            </NavbarItem>
            <NavbarItem className="max-md:hidden">
              <Button
                as={Link}
                href={"/signin"}
                variant="light"
                radius="sm"
                className="text-primary"
              >
                {t("signIn")}
              </Button>
            </NavbarItem>
            {/* <NavbarItem className="max-md:hidden">
              <Button
                as={Link}
                href={"/signup"}
                radius="sm"
                className="border-1.5 bg-primary hover:bg-primary text-white"
              >
                {t("createAccount")}
              </Button>
            </NavbarItem> */}
          </NavbarContent>
        )}

        {/* === Mobile Menu === */}
        {/* <NavbarMenu className="bg-white">
          {filteredLinks?.map((navMenu) => (
            <NavbarMenuItem key={navMenu.id}>
              <Button
                as={Link}
                href={navMenu.path || "/"}
                className="justify-start"
                variant="light"
                fullWidth
                onClick={() => setIsMenuOpen(false)}
              >
                {t(navMenu.label)}
              </Button>
            </NavbarMenuItem>
          ))}
          {status !== "authenticated" && (
            <>
              <NavbarMenuItem className="mt-2 border-t-1 pt-2">
                <Button
                  as={Link}
                  href="/signin"
                  className="w-full justify-center bg-transparent text-primary"
                  variant="bordered"
                  fullWidth
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t("signIn")}
                </Button>
              </NavbarMenuItem>
              <NavbarMenuItem>
                <Button
                  as={Link}
                  href="/signup"
                  className="w-full justify-center bg-primary text-white"
                  fullWidth
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t("createAccount")}
                </Button>
              </NavbarMenuItem>
            </>
          )}
        </NavbarMenu> */}
        <NavbarMenu className="bg-white p-4">
          <SidebarManager mobile onNavigate={() => setIsMenuOpen(false)} />
        </NavbarMenu>

      </NavbarContainer>
    </>
  );
};

export default Navbar;
