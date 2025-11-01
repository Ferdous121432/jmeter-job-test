import React from "react";
import { Card, CardContent } from "../ui/card";
import { chartSegments, legendItems } from "@/lib/constants/mockdata";
import Image from "next/image";

export const EarningsBySourceSection = (): React.JSX.Element => {
  return (
    <Card className="glass-panel-60 equal-section h-full w-full overflow-hidden border-0">
      <CardContent className="flex h-full flex-col justify-between p-0">
        <header className="flex flex-col items-start justify-between gap-2 px-4 pt-4 pb-3 md:flex-row md:items-center md:gap-0 md:px-5 md:pt-6 md:pb-4">
          <h2 className="text-base font-medium text-(--text-color-black100) md:text-lg">
            Earning By Source
          </h2>

          <div className="text-base leading-[18px] font-medium md:text-lg">
            <span className="text-sm font-medium text-(--text-color-black70) md:text-lg">
              Toggle:
            </span>
            <span className="text-lg font-medium text-(--text-color-black100) md:text-2xl">
              {"  "}
              $14,820
            </span>
          </div>
        </header>

        <div className="mx-auto mt-auto flex flex-col items-center gap-4 px-4 pb-4 md:items-end md:gap-4 md:px-6 md:pb-6 xl:px-[34px]">
          <div className="w/full flex max-w-full flex-col items-center gap-4 md:max-w-[360px] md:items-end md:gap-4">
            <div className="relative h-[140px] w-full max-w-[280px] md:h-40 md:max-w-full xl:h-[180px]">
              {chartSegments.map((segment, index) => (
                <Image
                  key={`segment-${index}`}
                  className={`${segment.className} scale-75 md:scale-90 xl:scale-100`}
                  alt="Chart segment"
                  src={segment.src}
                />
              ))}

              <div className="absolute top-[calc(50%+12px)] left-[calc(50%-28px)] flex flex-col items-start justify-center md:top-[calc(50%+15px)] md:left-[calc(50%-32px)] xl:top-[alc(50%+17px)] xl:left-[calc(50%-36px)]">
                <div className="text-2xl leading-[150%] font-semibold text-(--text-color-black100) md:text-3xl xl:text-[36px]">
                  75%
                </div>
              </div>
            </div>

            <div className="flex w-full flex-wrap items-center justify-center gap-2 md:gap-2.5">
              {legendItems.map((item, index) => (
                <div
                  key={`legend-${index}`}
                  className="inline-flex items-center rounded-md py-0.5 pr-2 pl-1 md:pr-3 md:pl-2"
                >
                  <Image
                    className="h-3 w-3 md:h-4 md:w-4"
                    alt="Dot"
                    src={item.dotSrc}
                  />
                  <span className="text-xs leading-[140%] font-normal whitespace-nowrap text-(--text-color-black100) md:text-sm">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
