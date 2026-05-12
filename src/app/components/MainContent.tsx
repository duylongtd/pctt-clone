import React from "react";
import Image from "next/image";
import MenuItem from "../common/MenuItem";
import MeteoItems from "../common/MeteoItems";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
interface MainContentProps {
  children: React.ReactNode;
}

const MainContent = ({ children }: MainContentProps) => {
  const menuItems = [
    {
      label: "Khí tượng",
      children: [
        { label: "Bão, áp thấp nhiệt đới" },
        { label: "Mưa lớn diện rộng" },
        { label: "Nắng nóng" },
        { label: "Dông, lốc, gió giật mạnh" },
        { label: "Không khí lạnh" },
      ],
    },
    {
      label: "Thủy văn",
      children: [
        { label: "Lũ và ngập lụt" },
        { label: "Lũ quét SLĐ" },
        { label: "Hạn hán và xâm nhập mặn" },
      ],
    },
    {
      label: "Hải văn",
      children: [
        { label: "Triều cường" },
        { label: "Nước dâng" },
        { label: "Thời tiết nguy hiểm trên biển" },
      ],
    },
    {
      label: "Chương trình - Kế hoạch",
      children: [],
    },
    {
      label: "Báo cáo - Thống kê",
      children: [],
    },
    {
      label: "Hướng dẫn ứng phó",
      children: [],
    },
  ];

  const imagesDisplay = [
    { link: "https://pctt.hatinh.gov.vn/images/untitled-2.jpg" },
    {
      link: "https://pctt.hatinh.gov.vn/images/kh%C3%AD-t%C6%B0%C6%A1ng-th%E1%BB%A7y-v%C4%83n.jpg",
    },
    {
      link: "https://pctt.hatinh.gov.vn/images/c%E1%BB%93ng-%C4%91i%E1%BB%87n-t%E1%BB%AD-h%C3%A0-t%C4%A9nh.jpg",
    },
    {
      link: "https://pctt.hatinh.gov.vn/images/k%E1%BB%B9-thu%C3%A2t-ch%E1%BB%91ng-thi%C3%AAn-tai.jpg",
    },
    {
      link: "https://pctt.hatinh.gov.vn/images/t%E1%BB%95ng-c%E1%BB%A5c-klhsi-t%C6%B0%E1%BB%A3ng-th%E1%BB%A7y-v%C4%83n.jpg",
    },
    { link: "https://pctt.hatinh.gov.vn/images/pctttttt.jpg" },
  ];

  const meteoItems = [
    {
      content:
        "DỰ BÁO THỜI TIẾT HẠN 5 NGÀY PHỤC VỤ NGÀY LỄ QUỐC KHÁNH MÙNG 2 THÁNG 9 (từ ngày 02/09/2021 đến ngày 06/09/2021)",
    },
    { content: "Cảnh báo lũ quét" },
    { content: "Cảnh báo nắng nóng" },
  ];

  const filterItems = [
    {
      label: "Sở - Ban - Ngành:",
      displayLabel: "Chọn Sở - Ban - Ngành",
      value: ["Sở NN&PTNT", "Sở TN&MT", "Sở GD&ĐT"],
    },
    {
      label: "Thành phố - Huyện - Thị:",
      displayLabel: "Chọn Thành phố - Huyện - Thị",
      value: ["Hà Tĩnh", "Thạch Hà", "Hương Khê", "Cẩm Xuyên"],
    },
    {
      label: "Website khác:",
      displayLabel: "Chọn Website khác",
      value: [
        "Báo Hà Tĩnh",
        "Trung tâm CNTT&&TT Hà Tĩnh",
        "Website 3",
        "Website 4",
      ],
    },
  ];

  return (
    <div className="w-full flex my-4">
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

        {/* menu items */}
        <div className="flex flex-col gap-1 mt-4">
          {menuItems.map((item, i) => (
            <MenuItem
              key={i}
              label={item.label}
              childrenItems={item.children}
            />
          ))}
        </div>

        {/* news items */}
        <div className="mt-4">
          <div className="bg-[#ff8831] flex items-center justify-center py-1">
            <h3 className="text-slate-50 font-bold uppercase">
              Khí tượng thủy văn
            </h3>
          </div>

          <div>
            {meteoItems.map((item, index) => (
              <MeteoItems key={index} content={item.content} />
            ))}
          </div>
        </div>

        {/* HaTinh's map */}
        <div
          className="bg-[#0070bc] mt-4 p-0.5 rounded-tl-xl rounded-br-xl cursor-pointer"
          onClick={() =>
            window.open("https://maps.app.goo.gl/BxNGrCbntjgYLr9p6", "_blank")
          }
        >
          <h4 className="text-slate-50 font-bold uppercase px-3 py-1">
            Bản đồ Hà Tĩnh
          </h4>
          <Image
            src="https://pctt.hatinh.gov.vn/templates/1/customer/images/map.png"
            alt="Map Ha Tinh"
            className="rounded-tl-xl rounded-br-xl"
            width={2000}
            height={2000}
            priority
            unoptimized
          />
        </div>

        {/* images */}
        <div className="mt-4 flex flex-col gap-2">
          {imagesDisplay.map((image, index) => (
            <Image
              key={index}
              src={image.link}
              alt={`Image ${index + 1}`}
              width={500}
              height={300}
              priority
              unoptimized
            />
          ))}
        </div>

        {/* filter */}
        <div className="mt-4">
          <div className="bg-[#eaf6ff] flex items-center justify-center py-1 text-[#0887df]">
            <h4 className="uppercase font-bold">Liên kết trang</h4>
          </div>

          <div className="p-2 border border-slate-200 flex flex-col gap-4">
            {filterItems.map((item, index) => (
              <div key={index} className="w-full">
                <span className="text-slate-600 text-base font-bold">
                  {item.label}
                </span>

                <Select>
                  <SelectTrigger className="w-full rounded-none cursor-pointer">
                    <SelectValue placeholder={item.displayLabel} />
                  </SelectTrigger>

                  <SelectContent className="rounded-none cursor-pointer">
                    {item.value.map((option, i) => (
                      <SelectItem key={i} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContent;
