import { DownloadIcon } from "lucide-react";
import React from "react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import Image from "next/image";
import { payoutData } from "@/lib/constants/mockdata";

export const PayoutHistorySection = (): React.JSX.Element => {
  return (
    <section className="relative h-full w-full rounded-2xl bg-[#ffffff4c] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] backdrop-blur-[2.0px] backdrop-brightness-100 backdrop-saturate-100 sm:rounded-3xl sm:p-5 md:overflow-hidden lg:p-6">
      <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:mb-8 sm:flex-row sm:items-center">
        <h2 className="typo-lg-medium text-base text-(--text-color-black100) sm:text-lg">
          Payout History
        </h2>
        <Button className="flex h-auto w-full touch-manipulation items-center justify-center gap-2 rounded-[66px] border border-solid border-[#1556d84c] bg-[linear-gradient(178deg,rgba(92,143,247,1)_0%,rgba(39,106,238,1)_100%)] px-4 py-2.5 text-sm font-medium text-white sm:w-auto sm:py-3">
          <DownloadIcon className="h-5 w-5 sm:h-6 sm:w-6" />
          <span className="xs:inline hidden">Export History</span>
          <span className="xs:hidden">Export</span>
        </Button>
      </div>

      <div className="overflow-x-auto rounded-2xl bg-[#ffffffba] sm:rounded-[20px]">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-[#e7f2f5] bg-white hover:bg-white">
              <TableHead className="th-cell w-[120px]">Date</TableHead>
              <TableHead className="th-cell">Amount</TableHead>
              <TableHead className="th-cell">Method</TableHead>
              <TableHead className="th-cell pl-6">Status</TableHead>
              <TableHead className="th-cell">Transaction ID</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {payoutData.map((payout, index) => (
              <TableRow
                key={index}
                className="h-16 border-b border-[#e7f2f5] sm:h-[72px]"
              >
                <TableCell className="td-cell-sx">{payout.date}</TableCell>
                <TableCell className="td-cell-sx">{payout.amount}</TableCell>
                <TableCell className="px-2">
                  <div className="inline-flex items-center gap-1">
                    <Image
                      className="aspect-[1] h-5 w-5 sm:h-6 sm:w-6"
                      alt="Payment method"
                      src={payout.methodIcon}
                      width={24}
                      height={24}
                    />
                    <span className="td-cell-sx p-0">{payout.method}</span>
                  </div>
                </TableCell>
                <TableCell className="px-2 py-3 sm:px-2 sm:py-4">
                  <Badge className="badge-active">{payout.status}</Badge>
                </TableCell>
                <TableCell className="td-cell-sx">
                  {payout.transactionId}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </section>
  );
};
