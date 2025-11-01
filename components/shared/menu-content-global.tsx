import React from "react";
import { Button } from "../ui/button";
import Image from "next/image";
import { menuItemsGlobal } from "@/lib/constants/mockdata";
import { ScrollArea } from "../ui/scroll-area";
import Link from "next/link";

export const MenuGlobal = (): React.JSX.Element => {
  return (
    <div className="mb-6 h-[calc(100dvh-8rem)] w-full max-w-[50px] rounded-2xl bg-[var(--whitebg)] lg:max-w-[72px] lg:rounded-3xl">
      <nav className="border-shadow flex h-full min-h-0 flex-col items-center overflow-hidden rounded-[20px] bg-[#ffffff0d] px-1 py-6">
        <ScrollArea className="h-full w-full">
          <div className="flex w-full flex-col items-center justify-start gap-2 py-6">
            {menuItemsGlobal.map((item) => (
              <Link href={item.link} key={item.id} className="w-full">
                <Button
                  key={item.id}
                  variant="ghost"
                  size="icon"
                  className={`relative h-8 w-8 items-center justify-center rounded-md xl:h-10 xl:w-10 ${
                    item.isActive
                      ? "rounded-[14px] border-t [border-top-style:solid] border-[none] bg-[linear-gradient(rgba(92,143,247,1),rgba(39,106,238,1)_100%)] p-1.5 shadow-[0_0_10px_rgba(92,143,247,0.8)]"
                      : "p-1"
                  }`}
                >
                  <Image
                    className={`${item.iconSize}`}
                    alt={item.alt}
                    src={item.icon}
                  />
                </Button>
              </Link>
            ))}
          </div>
        </ScrollArea>
      </nav>
    </div>
  );
};
