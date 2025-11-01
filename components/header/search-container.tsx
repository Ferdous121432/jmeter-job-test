import { BellIcon, MessageCircleMore } from "lucide-react";
import React from "react";
import { Separator } from "@radix-ui/react-separator";
import { Button } from "../ui/button";
import { Avatar, AvatarImage } from "@radix-ui/react-avatar";
import { Badge } from "../ui/badge";
import avaterImg from "../../public/assets/avater-img-1.png";
import SearchBox from "../shared/searchbox";

export const SearchContainer = (): React.JSX.Element => {
  const iconButtons = [
    {
      icon: MessageCircleMore,
      alt: "Message notification",
      badge: null,
    },
    {
      icon: BellIcon,
      alt: "Notifications",
      badge: "6",
    },
  ];

  return (
    <div className="relative inline-flex h-10 items-center justify-end gap-5">
      <SearchBox />

      <Separator orientation="vertical" className="h-7 w-px bg-gray-300" />

      <div className="relative inline-flex flex-[0_0_auto] items-center gap-2 lg:gap-4">
        {iconButtons.map((item, index) => (
          <div key={index} className="relative aspect-[1] h-10 w-10">
            <Button
              variant="ghost"
              size="icon"
              className="flex h-10 w-10 items-center justify-center rounded-[90px] bg-(--whitebg) p-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] backdrop-blur-[2.0px] backdrop-brightness-100 backdrop-saturate-100 [-webkit-backdrop-filter:blur(2.0px)_brightness(100.0%)_saturate(100.0%)] hover:bg-[#ffffff66]"
            >
              <item.icon className="h-5 w-5 text-gray-700" />
            </Button>
            {item.badge && (
              <Badge className="bg-radius-color hover:bg-radius-color absolute top-2.5 left-[23px] flex aspect-[1] h-2.5 w-2.5 flex-col items-center justify-center rounded-full border-[0.4px] border-solid border-red-600 bg-red-400 p-1 text-gray-50">
                <span className="text-text-white relative mt-[-3.40px] mb-[-2.60px] self-stretch text-center font-['Inter_Display-Medium',Helvetica] text-[6px] leading-[7.8px] font-medium tracking-[0]">
                  {item.badge}
                </span>
              </Badge>
            )}
          </div>
        ))}

        <Avatar className="relative mt-[-1.50px] mb-[-1.50px] aspect-[1] h-[43px] w-[41.5px]">
          <AvatarImage src={avaterImg.src} alt="User profile" />
        </Avatar>
      </div>
    </div>
  );
};
