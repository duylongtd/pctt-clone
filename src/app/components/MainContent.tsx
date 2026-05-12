import React from "react";
import Image from "next/image";
import { ChevronDown, SquareMenu } from "lucide-react";
import MenuItem from "../common/MenuItem";

interface MainContentProps {
  children: React.ReactNode;
}

const MainContent = ({ children }: MainContentProps) => {
  const menuItems = [
    {
      label: "Menu 1",
      children: [{ label: "Submenu 1-1" }, { label: "Submenu 1-2" }],
    },
    {
      label: "Menu 2",
      children: [],
    },
  ];

  return (
    <div className="w-full flex">
      <div className="w-[72%]">{children}</div>

      {/* fixed content */}
      <div className="w-[28%]">
        <Image
          src="https://pctt.hatinh.gov.vn/images/tiepnhan.jpg"
          alt="Description"
          width={2000}
          height={2000}
          priority
          unoptimized
        />

        <div className="flex flex-col gap-1 mt-4">
          {menuItems.map((item, i) => (
            <MenuItem
              key={i}
              label={item.label}
              childrenItems={item.children}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default MainContent;
