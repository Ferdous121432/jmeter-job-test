import React from "react";
import { Button } from "../ui/button";
import Image from "next/image";
import { menuItems } from "@/lib/constants/mockdata";
import Link from "next/link";

export const Menu = (): React.JSX.Element => {
  return (
    <div className="h-[424px] w-[74px] rounded-3xl bg-(--whitebg)">
      <nav className="flex flex-col items-center gap-8 overflow-hidden rounded-[20px] bg-[#ffffff0d] px-1 py-6 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.4),0_0_2px_rgba(255,255,255,0.3)]">
        <div className="flex w-10 flex-col items-center justify-center gap-[34px]">
          <div className="flex w-[26px] flex-col items-center justify-center gap-[41px]">
            <div className="mr-[-7.00px] ml-[-7.00px] flex w-10 flex-col items-center justify-center gap-4">
              {menuItems.map((item) => (
                <Link href={item.link} key={item.id} className="w-full">
                  <Button
                    key={item.id}
                    variant="ghost"
                    size="icon"
                    className={`relative h-10 w-10 items-center justify-center gap-1.5 rounded-md ${
                      item.isActive
                        ? "rounded-[14px] border-t [border-top-style:solid] border-[none] bg-[linear-gradient(rgba(92,143,247,1),rgba(39,106,238,1)_100%)] p-1.5 shadow-[0_0_10px_rgba(92,143,247,0.8)]"
                        : "p-1"
                    }`}
                  >
                    <Image
                      className={`${item.iconSize}`}
                      alt={item.alt}
                      src={item.icon}
                      width={24}
                      height={24}
                    />
                  </Button>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};
