"use client";
import React from "react";
import Icons from "./common/Icons";
import { menuItems } from "@/utils/helper";
import { usePathname } from "next/navigation";
import Link from "next/link";

const Sidebar = () => {
  const pathname = usePathname();

  return (
    <div className="pt-5.5 px-6 ">
      <a href="">
        <Icons icon={"logo"} />
      </a>

      <div className="mt-11.5 flex flex-col gap-1">
        {menuItems.map((item, index) => (
          <Link key={index} href={item.href}>
          <div
            
            className={`${pathname === item.href ? "bg-[#0000F5] text-white" : `bg-white ${item.textColor}`} flex items-center px-4 ${item.extraClass} gap-3 w-69.25 h-13.5 rounded-[99px]`}
          >
            <Icons icon={item.icon}  pathClass={pathname === item.href ? "stroke-[#fcfcfc] " : ""}/>
            <p
              className={`font-medium text-base leading-[160%] ${pathname === item.href ? "text-[#fcfcfc]" : `${item.textColor}`}`}
            >
              {item.text}
            </p>
          </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
