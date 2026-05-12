import {
  ChevronDown,
  ChevronRight,
  ChevronUp,
  SquareMenu,
} from "lucide-react";
import React from "react";

interface MenuItemProps {
  label: string;
  childrenItems?: { label: string }[];
}

const MenuItem = ({ label, childrenItems }: MenuItemProps) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const handleToggle = () => {
    if (childrenItems?.length === 0) return;
    setIsOpen(!isOpen);
  };

  return (
    <div>
      <div
        onClick={handleToggle}
        className={`flex justify-between items-center text-slate-50 bg-[#19679e] ${
          isOpen ? "px-2 pt-2 pb-0" : "p-2"
        } cursor-pointer hover:bg-[#155a8a]`}
      >
        <div className="flex items-center gap-2">
          {/* icon square-menu lucide react */}
          <SquareMenu className="text-slate-50" width={20} height={20} />

          <span className="font-bold text-lg">{label}</span>
        </div>

        {childrenItems && childrenItems.length > 0 && (
          <div
            className={`transition-transform duration-300 ${
              isOpen ? "rotate-180" : ""
            }`}
          >
            {isOpen ? (
              <ChevronDown
                className="text-slate-50"
                width={20}
                height={20}
              />
            ) : (
              <ChevronUp
                className="text-slate-50"
                width={20}
                height={20}
              />
            )}
          </div>
        )}
      </div>

      {/* children items and make the animation when drop down*/}
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        {childrenItems &&
          childrenItems.map((child, index) => (
            <div
              key={index}
              className="text-slate-600 transition-all
                duration-200 bg-slate-50 border border-b-slate-200 p-2 font-bold text-base w-full flex items-center"
            >
              {/* make the icon bold */}
              <ChevronRight
                className="text-[#217aca]"
                width={15}
                height={15}
                strokeWidth={4}
              />
              <span>{child.label}</span>
            </div>
          ))}
      </div>
    </div>
  );
};

export default MenuItem;