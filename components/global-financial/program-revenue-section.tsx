import { ChevronDownIcon } from "lucide-react";
import React from "react";
import { Button } from "../ui/button";
import { chartData, yAxisLabelsRevenue } from "@/lib/constants/mockdata";
import Image from "next/image";
import vec23 from "../../public/assets/vec23.svg";

export const ProgramRevenueTrendSection = (): React.JSX.Element => {
  return (
    <section className="glass-panel-30 panel-padding equal-section pb-8">
      <div className="mb-6 flex flex-col items-start justify-between gap-3 md:flex-row md:items-center md:gap-0">
        <h2 className="typo-lg-medium text-base text-[var(--text-color-black100)] md:text-lg">
          Program Revenue Trend
        </h2>

        <Button variant="ghost" className="dropdown-btn-glass h-auto">
          <span className="text-xs text-[var(--text-color-black100)] md:text-sm">
            Last 6 Month
          </span>
          <ChevronDownIcon className="h-4 w-4 md:h-6 md:w-6" />
        </Button>
      </div>

      <div className="flex items-end gap-3 md:gap-4">
        {/* Y-axis */}
        <div className="flex h-[260px] w-[29px] flex-col justify-between">
          {yAxisLabelsRevenue.map((label, index) => (
            <div key={index} className="y-axis-label h-full">
              {label}
            </div>
          ))}
        </div>

        {/* Chart area */}
        <div className="flex flex-1 flex-col">
          {/* Bars */}
          <div className="mb-3 flex items-end gap-2 md:gap-4">
            {chartData.map((item, index) => (
              <div
                key={index}
                className="flex flex-1 flex-col items-center gap-3"
              >
                {/* Value badge */}
                <div className="chart-value-badge relative">
                  <div className="text-xs font-medium whitespace-nowrap text-[var(--text-color-black100)]">
                    {item.value}
                  </div>
                  <Image
                    className="absolute top-[22px] left-[calc(50%-20px)] h-[7px] w-[9px]"
                    alt="Polygon"
                    src={item.polygonSrc}
                    width={12}
                    height={9}
                  />
                </div>

                {/* Bar */}
                <div
                  className={`chart-bar-gradient relative w-full ${item.height}`}
                >
                  <div
                    className={`chart-icon-container relative ${item.iconTop} ${item.iconLeft} ${item.iconBg}`}
                  >
                    {item.isComplex ? (
                      <div className="relative aspect-[1] h-5 w-5">
                        <div className="relative top-[5.21%] left-[17.71%] h-[89.58%] w-[64.59%]">
                          <Image
                            className="absolute top-0 left-0 h-[81.40%] w-full"
                            alt="Subtract"
                            src={item.iconSrc}
                          />
                        </div>
                      </div>
                    ) : item.isSubtract ? (
                      <div className="relative aspect-[1] h-5 w-5">
                        <div className="bg-grid-2 relative top-px left-px h-[17px] w-[17px]" />
                      </div>
                    ) : (
                      <Image
                        className="relative aspect-[1] h-5 w-5"
                        alt="Icon"
                        src={item.iconSrc}
                      />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* X-axis line */}
          <Image
            className="mb-3 h-px w-full object-cover"
            alt="Vector"
            src={vec23}
          />

          {/* Labels */}
          <div className="flex items-center justify-between">
            {chartData.map((item, index) => (
              <div
                key={index}
                className="flex flex-1 items-center justify-center px-1 py-0 md:px-2.5"
              >
                <div className="chart-label">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
