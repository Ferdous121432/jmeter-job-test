import React from "react";
import { Card, CardContent } from "../ui/card";
import Image from "next/image";
import { statsData } from "@/lib/constants/mockdata";
import type { StaticImageData } from "next/image";

type TopOverviewStat = {
  icon: string | StaticImageData;
  value: string;
  label: string;
  image?: string | StaticImageData;
  isFullImage?: boolean;
  imageClasses?: string;
  containerClasses?: string;
  imagePosition?: string;
}[];

export const TopOverviews = (): React.JSX.Element => {
  return (
    <div className="grid w-full grid-cols-2 items-start gap-4 lg:grid-cols-4">
      {statsData.map((stat, index) => (
        <Card
          key={index}
          className="border-shadow relative h-[180px] flex-1 rounded-3xl border-0 bg-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.15),inset_1px_0_0_rgba(255,255,255,0.12),inset_0_-1px_1px_rgba(0,0,0,0.18),inset_-1px_0_1px_rgba(0,0,0,0.12)] backdrop-blur-sm backdrop-brightness-95 backdrop-hue-rotate-[-6deg] backdrop-saturate-150 md:overflow-hidden"
        >
          <CardContent className="h-full p-0">
            <div className="absolute top-5 left-5 z-10 flex flex-col items-start gap-9">
              <div className="flex h-10 w-10 items-center justify-center rounded-[90px] bg-(--white-bgwhite-bg-65) p-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] backdrop-blur-[2px]">
                <Image
                  className="h-5 w-5"
                  alt="Icon"
                  src={stat.icon}
                  width="20"
                  height="20"
                />
              </div>

              <div className="flex flex-col items-start gap-1">
                <div className="text-2xl leading-[100%] font-semibold whitespace-nowrap text-(--text-color-black100) lg:text-4xl lg:leading-[120%]">
                  {stat.value}
                </div>

                <div className="text-xs leading-[100%] font-medium text-(--text-color-black80)">
                  {stat.label}
                </div>
              </div>
            </div>

            <div
              className={`absolute -z-10 h-[122px] w-[122px] overflow-clip rounded-[50%] ${stat.containerClasses}`}
            >
              {stat.isFullImage ? (
                <>
                  <Image
                    className={`absolute top-0 left-0 object-cover ${stat.imageClasses}`}
                    alt="Decorative element"
                    src={stat.image}
                    width={122}
                    height={122}
                  />
                  <div className="absolute top-1/2 left-1/2 h-[122px] w-[122px] -translate-x-1/2 -translate-y-1/2 mix-blend-hue" />
                </>
              ) : (
                <>
                  <Image
                    className={`absolute ${stat.imagePosition || "top-0 left-0"} object-cover ${stat.imageClasses}`}
                    alt="Decorative element"
                    src={stat.image}
                    width={122}
                    height={122}
                  />
                  <div className="absolute top-0 left-0 h-[122px] w-[122px] mix-blend-hue" />
                </>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
