import React from "react";
import { EarningsOverTimeSection } from "./earning-over-tine.sec";
import { EarningsBySourceSection } from "./earning-by-source-sec";

export const EarningsSection = (): React.JSX.Element => {
  return (
    <main className="grid w-full items-stretch gap-4 xl:grid-cols-[2fr_1fr]">
      <div className="h-full">
        <EarningsOverTimeSection />
      </div>
      <div className="h-full">
        <EarningsBySourceSection />
      </div>
    </main>
  );
};
