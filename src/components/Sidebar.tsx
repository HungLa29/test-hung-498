"use client";

import { Compass, Home, User } from "lucide-react";

const navItemClass =
  "flex flex-1 cursor-pointer items-center justify-center gap-4 transition duration-200 hover:scale-110 md:w-full md:flex-none md:justify-start";
export default function Sidebar() {

  return (

    <nav className="
      fixed bottom-0 left-0 z-20
      flex h-[70px] w-full
      items-center justify-around
      bg-[#111] px-7 text-white

      md:top-0 md:bottom-auto
      md:h-dvh md:w-[220px]
      md:flex-col md:justify-center md:gap-4
      md:px-5
    ">


      <div className={navItemClass}>
        <Home size={24}/>
        <span className="hidden md:inline">
          Trang chủ
        </span>
      </div>


      <div className={navItemClass}>
        <Compass size={24}/>
        <span className="hidden md:inline">
          Khám phá
        </span>
      </div>


      <div className={navItemClass}>
        <User size={24}/>
        <span className="hidden md:inline">
          Hồ sơ
        </span>
      </div>


    </nav>

  );
}