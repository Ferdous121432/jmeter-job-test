import React from "react";
import Logo from "./logo";
import UserBreadcrumb from "./user-breadcrumb";
import { SearchContainer } from "./search-container";

export default function Header() {
  return (
    <header className="w-full px-6 py-5">
      <div className="flex h-16 items-center justify-between gap-12 px-6">
        <Logo />
        <div className="flex w-full flex-1 justify-between">
          <div className="inline-flex h-full flex-[0_0_auto] flex-col items-start justify-between">
            <div className="lg:text-normal mt-px text-sm leading-[normal] font-medium tracking-[-0.48px] whitespace-nowrap text-black">
              Welcome Back, Mark
            </div>
            <UserBreadcrumb title="Chat" subtitle="Overview" />
          </div>
          <SearchContainer />
        </div>
      </div>
    </header>
  );
}
