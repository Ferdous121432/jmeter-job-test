import React from "react";
import { DropdownMenu, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { contextMenuItems } from "@/lib/constants/mockdata";
import Image from "next/image";
import { Separator } from "@radix-ui/react-separator";

export default function TextMoreOptions() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <div className="absolute top-[calc(50%-35px)] right-[calc(100%+10px)] z-10 flex h-[122px] w-[103px] overflow-hidden rounded-xl bg-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.15),inset_1px_0_0_rgba(255,255,255,0.12),inset_0_-1px_1px_rgba(0,0,0,0.11),inset_-1px_0_1px_rgba(0,0,0,0.09)] backdrop-blur-[2px] backdrop-brightness-98 backdrop-hue-rotate-[-4.6deg]">
          <div className="relative mt-3 ml-3 flex h-[98px] w-[79px] flex-col items-start gap-[7px]">
            {contextMenuItems.map((item, index) => (
              <React.Fragment key={index}>
                <button className="relative inline-flex w-full items-center gap-1 text-left transition-opacity hover:opacity-70">
                  <Image
                    className="relative h-3 w-3"
                    alt={item.label}
                    src={item.icon}
                    width="12"
                    height="12"
                  />
                  <span className="relative -mt-px flex w-fit items-center justify-center text-[10px] leading-3.5 font-normal whitespace-nowrap text-(--text-color-black100)">
                    {item.label}
                  </span>
                </button>
                {index < contextMenuItems.length - 1 && (
                  <Separator className="relative h-px w-full self-stretch" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </DropdownMenuTrigger>
    </DropdownMenu>
  );
}
