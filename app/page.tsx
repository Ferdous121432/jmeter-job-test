import { EarningsSection } from "@/components/global-financial/earning-section";
import { PayoutProgramSection } from "@/components/global-financial/payout-program-section";
import { RevenuePayoutSection } from "@/components/global-financial/revenue-payout-section";
import { TopOverviews } from "@/components/global-financial/top-overviews";
import HeaderGlobalFinancial from "@/components/header/header-global-overview";
import { BgGradiant } from "@/components/shared/background-gradiant";
import { MenuGlobal } from "@/components/shared/menu-content-global";
import { ScrollArea } from "@/components/ui/scroll-area";

export const metadata = {
  title: "Global FInancial",
  description: "Full chat interface with messages, chat, and profile sections",
};

export default function Home() {
  return (
    <div className="mx-auto max-w-[1440px] md:overflow-hidden">
      <BgGradiant />
      <HeaderGlobalFinancial />
      <main className="relative z-10 mx-4 flex items-start justify-center gap-4 md:gap-6 lg:gap-8 xl:gap-10">
        <MenuGlobal />

        <ScrollArea className="border-shadow h-[calc(100vh-2rem)] w-full max-w-7xl rounded-3xl bg-[var(--whitebg)]">
          <div className="flex flex-col gap-4 px-6 py-6">
            <TopOverviews />
            <RevenuePayoutSection />
            <EarningsSection />
            <PayoutProgramSection />
          </div>
        </ScrollArea>
      </main>
    </div>
  );
}
