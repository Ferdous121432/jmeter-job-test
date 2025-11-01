import { EyeIcon, SearchIcon } from "lucide-react";
import React from "react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { programData } from "@/lib/constants/mockdata";

export const ProgramEarningsSection = (): React.JSX.Element => {
  return (
    <section className="relative flex h-full w-full flex-col justify-between rounded-2xl bg-white/30 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] backdrop-blur-[2px] backdrop-brightness-100 backdrop-saturate-100 sm:rounded-3xl sm:p-5 md:overflow-hidden lg:p-6">
      {/* Header - mobile first */}
      <div className="mb-6 flex flex-col items-start gap-4 sm:mb-7 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="typo-lg-medium text-base text-(--text-color-black100) sm:text-lg">
          Program Earnings Breakdown
        </h2>

        <div className="relative mt-auto h-full w-full max-w-[200px] flex-1 sm:w-auto">
          <SearchIcon className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-(--text-color-black100) sm:h-5 sm:w-5" />
          <Input
            type="text"
            placeholder="Search Programs..."
            className="h-10 w-full rounded-xl border-0 bg-white/60 pr-4 pl-6 text-sm font-normal text-(--text-color-black100) shadow-[inset_0_1px_0_rgba(255,255,255,0.15),inset_1px_0_0_rgba(255,255,255,0.12),inset_0_-1px_1px_rgba(0,0,0,0.11),inset_-1px_0_1px_rgba(0,0,0,0.09)] backdrop-blur-[2px] backdrop-brightness-[80%] placeholder:text-[var(--text-color-black50)] focus-visible:ring-1 focus-visible:ring-blue-500 sm:h-12 md:rounded-2xl md:pl-10"
          />
        </div>
      </div>

      {/* Table - mobile first */}
      <div className="overflow-x-auto rounded-2xl bg-white/70 sm:rounded-[20px]">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-[#e7f2f5] bg-white hover:bg-white">
              <TableHead className="th-cell">Program</TableHead>
              <TableHead className="th-cell px-2 sm:px-4">Revenue</TableHead>
              <TableHead className="th-cell">Sales</TableHead>
              <TableHead className="th-cell items-end justify-center align-middle">
                Status
              </TableHead>
              <TableHead className="th-cell">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {programData.map((program, index) => (
              <TableRow
                key={index}
                className="h-16 border-b border-[#e7f2f5] hover:bg-transparent sm:h-[72px]"
              >
                <TableCell className="td-cell-sx">{program.name}</TableCell>
                <TableCell className="td-cell-sx px-2 sm:px-2">
                  {program.revenue}
                </TableCell>
                <TableCell className="td-cell-sx">{program.sales}</TableCell>
                <TableCell className="px-2 py-3 pr-8 sm:py-4">
                  {program.statusVariant === "active" ? (
                    <Badge className="badge-active">{program.status}</Badge>
                  ) : (
                    <Badge className="badge-paused">
                      <span className="badge-paused-text">
                        {program.status}
                      </span>
                    </Badge>
                  )}
                </TableCell>
                <TableCell className="px-2 py-3 pr-6 sm:py-4">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 touch-manipulation overflow-hidden rounded-full bg-white shadow-[inset_0_1px_0_rgba(255,255,255,0.15),inset_1px_0_0_rgba(255,255,255,0.12),inset_0_-1px_1px_rgba(0,0,0,0.11),inset_-1px_0_1px_rgba(0,0,0,0.09)] backdrop-blur-[2px] hover:bg-white/90 sm:h-9 sm:w-9"
                    aria-label="View program details"
                  >
                    <EyeIcon className="h-4 w-4 text-(--text-color-black100)" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </section>
  );
};
