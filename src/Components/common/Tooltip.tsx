import type { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

type TooltipProps = {
  children: ReactNode;
  content: string;
  position?: "top" | "bottom" | "left" | "Bottom";
};

function Tooltip({ children, content, position = "top" }: TooltipProps) {
  const positionClass = {
    top: ["left-1/2", "bottom-full", "-translate-x-1/2","mb-2",],
    bottom:  ["left-1/2", "top-full", "-translate-x-1/2","mt-2",],
    left: ["right-full", "top-1/2", "-translate-y-1/2", "mr-2"],
    right: ["left-full", "top-1/2", "-translate-x-1/2","mr-2"],
  }

  return (
    <div className={twMerge(["relative","group"])}>
      {children}
      {/*툴팁작성*/}
      <div
        className={twMerge(
          ["absolute","whitespace-nowrap"/* whitespace-nowrap: 줄바꿈 x */, "py-1"],
          positionClass[position],
          ["shadow-md","bg-gray-800","text-white", "rounded-md"],
          /*다크모드에서 css적용: dark를 붙이면됨*/
          ["text-xs","font-medium","dark:bg-white","dark:text-gray-800"],
          ["invisible", "group-hover:visible"],
          ["transition-all", "opacity-0", "group-hover:opacity-100"],
          ["scale-60", "group-hover:scale-100"]
        )}
      >
        {content}
      </div>
    </div>
  );
}

export default Tooltip;
