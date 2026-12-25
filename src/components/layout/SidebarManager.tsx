"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import AdminSideBar from "@/app/admin/component/AdminSideBar";
import SellerSideBar from "@/app/seller/component/SellerSideBar";
import SideNav from "../navbar/SideNav";
import DoctorSidebar from "@/app/doctor/component/DoctorSideBar";


interface SidebarManagerProps {
  mobile?: boolean; // Used when rendered in mobile menu
  onNavigate?: () => void; // Called when a link is clicked (closes mobile menu)
}

export default function SidebarManager({ mobile = false, onNavigate }: SidebarManagerProps) {
  const pathname = usePathname();

  // Detect which sidebar to render
  const getSidebarType = () => {
    if (pathname.startsWith("/admin")) return "admin";
    if (pathname.startsWith("/doctor")) return "doctor";
    if (pathname.startsWith("/seller")) return "seller";
    return "general";
  };

  const sidebarType = getSidebarType();

  // Render correct sidebar
  const renderSidebar = () => {
    const commonProps = { mobile, onNavigate };

    switch (sidebarType) {
      case "admin":
        return <AdminSideBar {...commonProps} />;
      case "doctor":
        return <DoctorSidebar {...commonProps} />;
         case "seller":
        return <SellerSideBar {...commonProps} />;
      default:
        return <SideNav {...commonProps} />;
    }
  };

  // For desktop, render normally
  if (!mobile) {
    return <div className="hidden md:block">{renderSidebar()}</div>;
  }

  // For mobile, let Navbar control open/close
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={sidebarType}
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -10 }}
        transition={{ duration: 0.2 }}
        className="flex flex-col gap-2"
      >
        {renderSidebar()}
      </motion.div>
    </AnimatePresence>
  );
}
