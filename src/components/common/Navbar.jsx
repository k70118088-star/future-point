"use client";
import Image from "next/image";
import React from "react";
import Icons from "./Icons";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";

const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
  return (
    <div className="h-[11.25vh] relative  py-7 px-3 lg:px-7.5 w-full bg-[#FCFCFC] shadow-[8px_0px_19.1px_0px_#004B8F0D] flex items-center justify-between">
      <div className="overflow-hidden">
        <p className="text-[#050505] font-semibold text-base sm:text-2xl md:text-3xl lg:text-4xl leading-[100%] sm:leading-[130%] truncate">
          {pathname === "/dashboard/dashboard" ? "Dashboard" : pathname === "/dashboard/notification" ? "Notification/Announcement":"somthing went worng"}
        </p>
      </div>
      <div className="flex items-center justify-center gap-3 sm:gap-8.75">
        <Link href={"/dashboard/notification"}>
          <div
            onClick={() => {
              router.push("/dashboard/notification");
            }}
            className="sm:h-14.5 sm:w-14.5 w-12 h-12 rounded-full cursor-pointer z-20 flex items-center justify-center bg-[#E6E6F1]"
          >
            <Icons icon={"bell"} />
          </div>
        </Link>
        <div className="flex items-center justify-center gap-1 sm:gap-2.75">
          <Image
            src={"/assets/profile.png"}
            height={"65"}
            width={"65"}
            alt="img"
            className="bg-center bg-cover bg-no-repeat rounded-full"
          />
          <div>
            <p className="font-semibold hidden md:block text-lg leading-[160%] text-[#050505]">
              Rajpal Singh
            </p>
            <p className="font-normal hidden md:block text-sm text-[#02066F] leading-[160%]">
              Parent
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
