import React from "react";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { summaryData } from "@/lib/constants/mockdata";

export const PayoutSummarySection = (): React.JSX.Element => {
  return (
    <Card className="h-full w-full rounded-3xl border-0 bg-[#ffffff99] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] backdrop-blur-[2.0px] backdrop-brightness-[100.0%] backdrop-saturate-[100.0%] [-webkit-backdrop-filter:blur(2.0px)_brightness(100.0%)_saturate(100.0%)] md:overflow-hidden">
      <CardContent className="flex h-full flex-col p-0">
        <header className="flex items-center gap-2.5 border-b border-solid border-[#c8defb] p-5">
          <h2 className="font-text-lg-font-medium text-[length:var(--text-lg-font-medium-font-size)] leading-[var(--text-lg-font-medium-line-height)] font-[number:var(--text-lg-font-medium-font-weight)] tracking-[var(--text-lg-font-medium-letter-spacing)] text-black [font-style:var(--text-lg-font-medium-font-style)]">
            Payout Summary
          </h2>
        </header>

        <div className="flex h-full flex-1 flex-col items-center justify-between gap-[19px] px-2 pt-[23px] pb-5">
          {summaryData.map((item, index) => (
            <div
              key={index}
              className="flex w-full max-w-[388px] items-center justify-between"
            >
              <div className="inline-flex flex-col items-start gap-0.5">
                <div className="font-text-base-font-medium text-text-color-black100 text-[length:var(--text-base-font-medium-font-size)] leading-[var(--text-base-font-medium-line-height)] font-[number:var(--text-base-font-medium-font-weight)] tracking-[var(--text-base-font-medium-letter-spacing)] [font-style:var(--text-base-font-medium-font-style)]">
                  {item.label}
                </div>
                <div className="text-text-color-black70 [font-family:'Inter',Helvetica] text-xs leading-[16.8px] font-medium tracking-[0]">
                  {item.subtitle}
                </div>
              </div>
              <div className={item.valueClass}>{item.value}</div>
            </div>
          ))}

          <div className="flex w-full max-w-[388px] items-center justify-between overflow-hidden rounded-xl bg-[#ffffff99] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] backdrop-blur-[2.0px] backdrop-brightness-[100.0%] backdrop-saturate-[100.0%] [-webkit-backdrop-filter:blur(2.0px)_brightness(100.0%)_saturate(100.0%)]">
            <div className="inline-flex flex-col items-start gap-0.5">
              <div className="font-text-base-font-medium text-text-color-black100 text-[length:var(--text-base-font-medium-font-size)] leading-[var(--text-base-font-medium-line-height)] font-[number:var(--text-base-font-medium-font-weight)] tracking-[var(--text-base-font-medium-letter-spacing)] [font-style:var(--text-base-font-medium-font-style)]">
                Platform Fee Thing
              </div>
              <div className="text-text-color-black70 [font-family:'Inter',Helvetica] text-xs leading-[16.8px] font-medium tracking-[0] whitespace-nowrap">
                Deducted from gross earning
              </div>
            </div>
            <div className="flex flex-col items-end gap-0.5">
              <div className="font-text-base-font-medium bg-[linear-gradient(148deg,rgba(255,101,101,1)_0%,rgba(236,66,19,1)_100%)] bg-clip-text text-right text-[length:var(--text-base-font-medium-font-size)] leading-[var(--text-base-font-medium-line-height)] font-[number:var(--text-base-font-medium-font-weight)] tracking-[var(--text-base-font-medium-letter-spacing)] text-transparent [font-style:var(--text-base-font-medium-font-style)] [-webkit-background-clip:text] [-webkit-text-fill-color:transparent] [text-fill-color:transparent]">
                15%
              </div>
              <div className="text-text-color-black70 [font-family:'Inter',Helvetica] text-xs leading-[16.8px] font-medium tracking-[0]">
                -$727.00
              </div>
            </div>
          </div>

          <div className="mt-[19px] flex w-full max-w-[388px] items-center gap-2">
            <Button
              variant="outline"
              className="h-auto flex-1 items-center justify-center gap-2 rounded-[100px] border border-solid border-[#1556d81a] bg-[#1556d826] px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.15),inset_1px_0_0_rgba(255,255,255,0.12),inset_0_-1px_1px_rgba(0,0,0,0.11),inset_-1px_0_1px_rgba(0,0,0,0.09)] backdrop-blur-[2.0px] backdrop-brightness-[80%] backdrop-hue-rotate-[-4.6deg] backdrop-saturate-[98.0%] [-webkit-backdrop-filter:blur(2.0px)_brightness(80%)_saturate(98.0%)_hue-rotate(-4.6deg)] hover:bg-[#1556d826]"
            >
              <span className="font-text-sm-font-medium bg-[linear-gradient(178deg,rgba(92,143,247,1)_0%,rgba(39,106,238,1)_100%)] bg-clip-text text-center text-[length:var(--text-sm-font-medium-font-size)] leading-[var(--text-sm-font-medium-line-height)] font-[number:var(--text-sm-font-medium-font-weight)] tracking-[var(--text-sm-font-medium-letter-spacing)] text-transparent [font-style:var(--text-sm-font-medium-font-style)] [-webkit-background-clip:text] [-webkit-text-fill-color:transparent] [text-fill-color:transparent]">
                View History
              </span>
            </Button>
            <Button className="h-auto flex-1 items-center justify-center gap-2 rounded-[100px] bg-[linear-gradient(178deg,rgba(92,143,247,1)_0%,rgba(39,106,238,1)_100%)] px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.15),inset_1px_0_0_rgba(255,255,255,0.12),inset_0_-1px_1px_rgba(0,0,0,0.11),inset_-1px_0_1px_rgba(0,0,0,0.09)] backdrop-blur-[2.0px] backdrop-brightness-[80%] backdrop-hue-rotate-[-4.6deg] backdrop-saturate-[98.0%] [-webkit-backdrop-filter:blur(2.0px)_brightness(80%)_saturate(98.0%)_hue-rotate(-4.6deg)] hover:bg-[linear-gradient(178deg,rgba(92,143,247,1)_0%,rgba(39,106,238,1)_100%)]">
              <span className="font-text-sm-font-medium text-center text-[length:var(--text-sm-font-medium-font-size)] leading-[var(--text-sm-font-medium-line-height)] font-[number:var(--text-sm-font-medium-font-weight)] tracking-[var(--text-sm-font-medium-letter-spacing)] text-white [font-style:var(--text-sm-font-medium-font-style)]">
                Request Manual Payout
              </span>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
