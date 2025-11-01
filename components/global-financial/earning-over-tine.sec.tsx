"use client";
import Image from "next/image";
import { ChevronDownIcon } from "lucide-react";
import React, { useState } from "react";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { months, yAxisLabels } from "@/lib/constants/mockdata";
import line1 from "@/public/assets/icons/line-1.svg";
import line2 from "@/public/assets/icons/line-2.svg";
import line1bg from "@/public/assets/icons/line-1-background.svg";
import line2bg from "@/public/assets/icons/line-2-background.svg";
import xline from "@/public/assets/icons/x-line.svg";
import polygon from "@/public/assets/icons/polygon-4.svg";

type TimeRange = "Monthly" | "Weekly";

export const EarningsOverTimeSection = (): React.JSX.Element => {
  const [selectedRange, setSelectedRange] = useState<TimeRange>("Monthly");

  return (
    <section className="glass-panel-30 panel-padding equal-section">
      <header className="mb-6 flex flex-col items-start justify-between gap-3 md:mb-8 md:flex-row md:items-center md:gap-0 xl:mb-12">
        <h2 className="typo-lg-medium text-base text-(--text-color-black100) md:text-lg">
          Earning Over Time
        </h2>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="inline-flex h-auto items-center gap-2 overflow-hidden rounded-xl bg-[#ffffff99] px-3 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.15),inset_1px_0_0_rgba(255,255,255,0.12),inset_0_-1px_1px_rgba(0,0,0,0.11),inset_-1px_0_1px_rgba(0,0,0,0.09)] backdrop-blur-[2.0px] backdrop-brightness-80 backdrop-hue-rotate-[-4.6deg] backdrop-saturate-[98.0%] hover:bg-[#ffffffb3] md:rounded-2xl md:p-4"
            >
              <span className="font-text-sm-font-medium text-text-color-black100 text-xs leading-(--text-sm-font-medium-line-height) font-(--text-sm-font-medium-font-weight) tracking-(--text-sm-font-medium-letter-spacing) [font-style:var(--text-sm-font-medium-font-style)] md:text-[length:var(--text-sm-font-medium-font-size)]">
                {selectedRange}
              </span>
              <ChevronDownIcon className="h-4 w-4 md:h-6 md:w-6" />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            className="min-w-[160px] rounded-xl border-0 bg-white/80 p-1 shadow-[0_8px_24px_rgba(0,0,0,0.08)] backdrop-blur-[6px]"
          >
            {(["Monthly", "Weekly"] as TimeRange[]).map((opt) => (
              <DropdownMenuItem
                key={opt}
                onClick={() => setSelectedRange(opt)}
                className={`cursor-pointer rounded-lg px-3 py-2 text-sm text-(--text-color-black100) focus:bg-white/60 ${
                  selectedRange === opt ? "bg-white/60" : ""
                }`}
              >
                {opt}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </header>

      <div className="flex gap-2 md:gap-3 xl:gap-5">
        <aside className="hidden h-40 flex-col items-end justify-between pt-px md:flex md:h-48 xl:h-60">
          {yAxisLabels.map((label, index) => (
            <div
              key={index}
              className="text-text-color-black70 text-right text-[10px] leading-[16.8px] font-medium tracking-[0] md:text-xs"
            >
              {label}
            </div>
          ))}
        </aside>

        <div className="flex flex-1 flex-col gap-3 md:gap-4 xl:gap-5">
          <div className="relative">
            <div className="bg-grid relative h-40 w-full md:h-48 xl:h-60">
              <Image
                className="absolute top-0 left-0 h-full w-full"
                alt="Line background"
                src={line2bg}
              />
              <Image
                className="absolute top-[14.15%] left-0 h-[61.62%] w-[100.06%]"
                alt="Line"
                src={line2}
              />
              <Image
                className="absolute top-0 left-0 h-full w-[100.06%]"
                alt="Line background"
                src={line1bg}
              />
              <Image
                className="absolute top-[12.69%] left-0 h-[66.35%] w-[100.06%]"
                alt="Line"
                src={line1}
              />

              <div className="absolute top-[25.62%] left-[49.37%] hidden h-[4.17%] w-0 md:block">
                <div className="shadow-drop-shadow-2 bg-themes-white-100 absolute top-[calc(50.00%_-_8px)] left-[calc(50.00%_-_8px)] h-4 w-4 rounded-[8px] md:top-[calc(50.00%_-_10px)] md:left-[calc(50.00%_-_10px)] md:h-5 md:w-5 md:rounded-[10px]" />
                <div className="absolute top-[calc(50.00%_-_6px)] left-[calc(50.00%_-_6px)] h-3 w-3 rounded-md bg-[linear-gradient(178deg,rgba(92,143,247,1)_0%,rgba(39,106,238,1)_100%)] md:top-[calc(50.00%_-_8px)] md:left-[calc(50.00%_-_8px)] md:h-4 md:w-4 md:rounded-lg" />
                <div className="bg-themes-white-100 absolute top-[calc(50.00%_-_3px)] left-[calc(50.00%_-_3px)] h-1.5 w-1.5 rounded md:top-[calc(50.00%_-_4px)] md:left-[calc(50.00%_-_4px)] md:h-2 md:w-2" />
              </div>
            </div>

            <Image
              className="h-px w-full object-cover"
              alt="X line"
              src={xline}
            />

            <div className="absolute top-[20px] left-[calc(49.37%_-_22px)] flex flex-col items-center justify-center rounded-md bg-white px-2 py-1 shadow-[0px_4px_15.7px_#b2ccff82] md:top-[27px] md:left-[calc(49.37%_-_27.5px)] md:rounded-lg md:px-3 md:py-1.5">
              <span className="font-text-sx-font-medium text-text-color-black100 text-[8px] leading-[var(--text-sx-font-medium-line-height)] [font-weight:var(--text-sx-font-medium-font-weight)] [letter-spacing:var(--text-sx-font-medium-letter-spacing)] whitespace-nowrap [font-style:var(--text-sx-font-medium-font-style)] md:text-[length:var(--text-sx-font-medium-font-size)]">
                $5,678
              </span>
              <Image
                className="absolute top-[20px] left-1/2 h-1 w-[5px] -translate-x-1/2 md:top-[27px] md:h-1.5 md:w-[7px]"
                alt="Polygon"
                src={polygon}
              />
            </div>
          </div>

          <nav className="scrollbar-hide flex items-center justify-between overflow-x-auto">
            {months.map((month, index) => (
              <div
                key={index}
                className="flex min-w-[24px] items-center justify-center px-1 md:min-w-[28px] md:px-1.5 xl:min-w-[34.25px] xl:px-2.5"
              >
                <span
                  className={
                    month.isActive
                      ? "font-text-sx-font-semibold bg-[linear-gradient(178deg,rgba(92,143,247,1)_0%,rgba(39,106,238,1)_100%)] bg-clip-text text-center text-[9px] leading-[var(--text-sx-font-semibold-line-height)] [font-weight:var(--text-sx-font-semibold-font-weight)] [letter-spacing:var(--text-sx-font-semibold-letter-spacing)] text-transparent [font-style:var(--text-sx-font-semibold-font-style)] [-webkit-background-clip:text] [-webkit-text-fill-color:transparent] [text-fill-color:transparent] md:text-[10px] xl:text-[length:var(--text-sx-font-semibold-font-size)]"
                      : "text-text-color-black70 text-center [font-family:'Inter',Helvetica] text-[9px] leading-[16.8px] font-medium tracking-[0] md:text-[10px] xl:text-xs"
                  }
                >
                  {month.label}
                </span>
              </div>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
};
