import React from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import Image from "next/image";
import { attachmentButtons } from "@/lib/constants/mockdata";
import mic2 from "../../public/assets/mic2.svg";
import f23 from "../../public/assets/f23.svg";

export default function ChatInputContainer() {
  return (
    <div className="absolute right-6 bottom-6 left-6 flex flex-row-reverse items-center justify-between gap-4">
      <div className="flex h-12 w-full max-w-[800px] flex-1 justify-between overflow-hidden rounded-[99px] bg-white/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.15),inset_1px_0_0_rgba(255,255,255,0.12),inset_0_-1px_1px_rgba(0,0,0,0.11),inset_-1px_0_1px_rgba(0,0,0,0.09)] backdrop-blur-[2px] backdrop-brightness-98 backdrop-hue-rotate-[-4.6deg]">
        <Input
          placeholder="Type a message..."
          className="mt-[15px] ml-5 h-[18px] w-[120px] border-0 bg-transparent p-0 text-[14px] leading-[1.3] font-normal whitespace-nowrap text-(--text-color-black70) focus-visible:ring-0 focus-visible:ring-offset-0"
        />

        <div className="mr-2 flex justify-end gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="ml-[155px] h-5 w-5 self-center p-0 hover:bg-transparent"
          >
            <Image
              className="aspect-[1] h-5 w-5"
              alt="Mic"
              src={mic2}
              width="20"
              height="20"
            />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="mt-1 ml-3 h-10 w-10 p-0 hover:bg-transparent"
          >
            <Image
              className="h-10 w-10"
              alt="Send"
              src={f23}
              width="40"
              height="40"
            />
          </Button>
        </div>
      </div>

      <div className="inline-flex items-center gap-1">
        {attachmentButtons.map((button, index) => (
          <Button
            key={index}
            variant="ghost"
            size="icon"
            className="relative h-10 w-10 overflow-hidden rounded-[99px] bg-transparent p-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.15),inset_1px_0_0_rgba(255,255,255,0.12),inset_0_-1px_1px_rgba(0,0,0,0.11),inset_-1px_0_1px_rgba(0,0,0,0.09)] backdrop-blur-[2px] backdrop-brightness-98 backdrop-hue-rotate-[-4.6deg] hover:bg-transparent"
          >
            <Image
              className="absolute top-[calc(50%-9px)] left-[calc(50%-9px)] aspect-[1]"
              alt={button.alt}
              src={button.icon}
              width="18"
              height="18"
            />
          </Button>
        ))}
      </div>
    </div>
  );
}
