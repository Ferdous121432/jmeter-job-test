import React from "react";
import { ProgramEarningsSection } from "./program-earning-section";
import { PayoutHistorySection } from "./payout-history-section";

export const PayoutProgramSection = (): React.JSX.Element => {
  return (
    <main className="min-h-[calc(100vh-20rem)]">
      <div className="flex w-full flex-col items-start gap-4 lg:flex-row">
        <ProgramEarningsSection />
        <PayoutHistorySection />
      </div>
    </main>
  );
};
