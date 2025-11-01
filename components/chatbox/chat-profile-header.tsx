import Image from "next/image";
import React from "react";
import { Button } from "../ui/button";
import { headerActions } from "@/lib/constants/mockdata";
import { Avatar } from "../ui/avatar";
import { AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import avaterImg2 from "@/public/assets/avater-img-2.png";

export default function ChatProfileHeader() {
  return (
    <header className="absolute top-0 left-0 flex h-full w-full justify-between gap-6 bg-white/40 px-6">
      <div className="mt-6 inline-flex h-12 w-[238px] items-center gap-4">
        <Avatar className="relative h-12 w-12">
          <AvatarImage src={avaterImg2.src} alt="Kevin Robertson" />
          <AvatarFallback>KR</AvatarFallback>
        </Avatar>

        <div className="inline-flex flex-col items-start gap-1">
          <h2 className="text-[18px] leading-[1.4] font-medium text-(--text-color-black100)">
            Kevin Robertson
          </h2>

          <p className="w-[174px] truncate bg-[linear-gradient(178deg,rgba(92,143,247,1)_0%,rgba(39,106,238,1)_100%)] bg-clip-text text-[10px] leading-[1.4] text-transparent [-webkit-background-clip:text] [-webkit-text-fill-color:transparent]">
            Online
          </p>
        </div>
      </div>

      <div className="mt-7 inline-flex h-10 w-[136px] items-center gap-2">
        {headerActions.map((action, index) => (
          <Button
            key={index}
            variant="ghost"
            size="icon"
            className="relative h-10 w-10 rounded-[44px] bg-transparent p-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.15),inset_1px_0_0_rgba(255,255,255,0.12),inset_0_-1px_1px_rgba(0,0,0,0.11),inset_-1px_0_1px_rgba(0,0,0,0.09)] backdrop-blur-[2px] backdrop-brightness-98 backdrop-hue-rotate-[-4.6deg] hover:bg-transparent"
          >
            <Image
              className="absolute top-[calc(50%-10px)] left-[calc(50%-10px)] aspect-[1] h-5 w-5"
              alt={action.alt}
              src={action.icon}
              width="20"
              height="20"
            />
          </Button>
        ))}
      </div>
    </header>
  );
}
