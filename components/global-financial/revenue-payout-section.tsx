import React from "react";
import { ProgramRevenueTrendSection } from "./program-revenue-section";
import { PayoutSummarySection } from "./payout-summary-section";

export const RevenuePayoutSection = (): React.JSX.Element => {
  return (
    <div className="grid w-full items-stretch gap-4 xl:grid-cols-[2fr_1fr]">
      <div className="h-full">
        <ProgramRevenueTrendSection />
      </div>
      <div className="h-full">
        <PayoutSummarySection />
      </div>
    </div>
  );
};
