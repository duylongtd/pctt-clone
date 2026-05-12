import React from "react";
import Image from "next/image";

const Header = () => {
  return (
    <div className="relative overflow-hidden">
      {/* Banner */}
      <Image
        src="https://pctt.hatinh.gov.vn/templates/1/customer/images/logo_ovl.png"
        alt="banner"
        width={2000}
        height={200}
        priority
        unoptimized
        className="
          w-full
          h-30
          md:h-auto
          object-cover
          relative
          z-10
        "
      />

      {/* Content */}
      <div
        className="
          absolute
          inset-0
          z-20
          flex
          items-center
          px-3
          md:px-6
        "
      >
        <div
          className="
            flex
            items-center
            gap-3
            md:gap-5
          "
        >
          {/* Logo */}
          <Image
            src="https://pctt.hatinh.gov.vn/templates/1/customer/images/logo_pctt_new.png"
            alt="logo"
            width={140}
            height={140}
            priority
            unoptimized
            className="
              w-15
              h-15
              md:w-35
              md:h-35
              object-contain
            "
          />

          {/* Text */}
          <div className="leading-tight">
            <h3
              className="
                text-[#19669e]
                font-bold
                uppercase
                font-[Arial]
                text-[10px]
                sm:text-[12px]
                md:text-[18px]
                [text-shadow:-1px_0_white,0_1px_white,1px_0_white,0_-1px_white]
              "
            >
              ỦY BAN NHÂN DÂN TỈNH HÀ TĨNH
            </h3>

            <h2
              className="
                text-red-500
                font-bold
                uppercase
                text-[12px]
                sm:text-[13px]
                md:text-[18px]
                lg:text-[27px]
                w-[73%]
                text-center
                [text-shadow:2px_0_0_#fff,-2px_0_0_#fff,0_2px_0_#fff,0_-2px_0_#fff,1px_1px_#fff,-1px_-1px_0_#fff,1px_-1px_0_#fff,-1px_1px_0_#fff]
              "
            >
              Thông tin phòng chống thiên tai tỉnh Hà Tĩnh
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;