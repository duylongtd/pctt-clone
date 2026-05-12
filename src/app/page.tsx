"use client";

import React, { useState } from "react";
import Header from "./components/Header";
import NavBar from "./common/NavBar";
import { Search } from "lucide-react";
import MainContent from "./components/MainContent";

const Home = () => {
  const [open, setOpen] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date());

  const listItems = [
    "TRANG CHỦ",
    "GIỚI THIỆU",
    "TIN TỨC",
    "CƠ SỞ DỮ LIỆU",
    "DỰ BÁO, CẢNH BÁO",
    "PHỔ BIẾN KIẾN THỨC",
    "VĂN BẢN",
    "HỎI ĐÁP",
    "LIÊN HỆ",
  ];

  return (
    <div>
      <div className="w-full lg:w-[80%] mx-auto">
        <Header />

        {/* Desktop Navbar */}
        <div className="hidden md:block">
          <NavBar
            className="
              flex
              items-center
              text-white
              bg-[#19679e]
              uppercase
              font-bold
              text-sm
              cursor-pointer
              overflow-x-auto
            "
            classNameItems="
              flex
              items-center
              py-3
              px-4
              whitespace-nowrap
              hover:bg-[#155a8a]
              transition
            "
            listItems={listItems}
          />
        </div>

        {/* Mobile Navbar */}
        <div className="md:hidden bg-[#19679e] text-white">
          {/* Hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="
              p-4
              flex
              flex-col
              gap-1
            "
          >
            <span className="w-6 h-0.75 bg-white rounded"></span>
            <span className="w-6 h-0.75 bg-white rounded"></span>
            <span className="w-6 h-0.75 bg-white rounded"></span>
          </button>

          {/* Mobile Menu */}
          {open && (
            <NavBar
              className="
                flex
                flex-col
                text-white
                uppercase
                font-bold
                text-sm
              "
              classNameItems="
                px-4
                py-3
                border-t
                border-[#2f7ab0]
                hover:bg-[#155a8a]
                transition
              "
              listItems={listItems}
            />
          )}
        </div>

        {/* search filter and date display */}
        <div className="flex justify-between items-center p-2 bg-slate-100">
          {/* display date with format day of week, dd/mm/yyyy */}
          <h4>
            {currentDate.toLocaleDateString("vi-VN", {
              weekday: "long",
              year: "numeric",
              month: "2-digit",
              day: "2-digit",
            })}
          </h4>

          {/* search filter with icon search of icon library lucide and UI library  shadcn*/}
          <div className="flex items-center bg-slate-100 border border-gray-300 rounded pr-2 cursor-pointer">
            <input
              type="text"
              placeholder="Tìm kiếm..."
              className="
                border
                border-gray-300
                rounded
                py-1
                px-4
                w-70
                focus:outline-none
                focus:ring-2
                focus:ring-blue-500
                bg-white
              "
            />
            <button className="ml-2 cursor-pointer">
              <Search className="w-4 h-4 text-gray-500" />
            </button>
          </div>
        </div>

        {/* main content */}
        <MainContent>
          <h1 className="text-2xl font-bold">Welcome to the Home Page</h1>
          <p className="mt-4">
            This is the main content area where you can add your components.
          </p>
        </MainContent>
      </div>
    </div>
  );
};

export default Home;
