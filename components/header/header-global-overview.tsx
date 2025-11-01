import React from "react";
import Logo from "./logo";
import UserBreadcrumb from "./user-breadcrumb";
import { SearchContainer } from "./search-container";

export default function HeaderGlobalFinancial() {
  return (
    <header className="w-full px-6 py-5">
      <div className="flex h-16 flex-row items-center justify-between gap-12 px-6">
        <Logo />
        <div className="flex w-full flex-1 items-center justify-between">
          <div className="inline-flex h-full flex-[0_0_auto] flex-col items-center justify-between">
            <UserBreadcrumb title="GLOBAL FINANCIAL" subtitle="Overview" />
          </div>
          <SearchContainer />
        </div>
      </div>
    </header>
  );
}
