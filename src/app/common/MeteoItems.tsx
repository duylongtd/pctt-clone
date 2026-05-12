import { Circle } from "lucide-react";
import React from "react";

const MeteoItems = ({ content }: { content: string }) => {
  return (
    <div className="flex items-start bg-slate-100 border border-slate-50 p-4 gap-4">
      <Circle
        className="text-[#ff8831] shrink-0 mt-2"
        width={10}
        height={10}
      />

      <h4>{content}</h4>
    </div>
  );
};

export default MeteoItems;