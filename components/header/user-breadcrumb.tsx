import React from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../ui/breadcrumb";

export default function UserBreadcrumb({
  title,
  subtitle,
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <Breadcrumb>
      <BreadcrumbList className="flex items-center gap-0">
        <BreadcrumbItem>
          <BreadcrumbLink className="flex items-center justify-center rounded-lg px-2 py-1 text-center text-sm leading-5 font-medium tracking-[0] whitespace-nowrap text-[#00000066]">
            {subtitle}
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator className="text-sm leading-5 font-normal tracking-[0] text-[#00000033]">
          /
        </BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbPage className="flex items-center justify-center rounded-lg px-2 py-1 text-center text-base leading-5 font-medium tracking-[0] whitespace-nowrap text-black">
            {title}
          </BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
