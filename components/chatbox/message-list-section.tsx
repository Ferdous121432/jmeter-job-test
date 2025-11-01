import { MenuIcon, SearchIcon } from "lucide-react";
import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { ScrollArea } from "../ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import Image from "next/image";
import { chatList } from "@/lib/constants/mockdata";
import tick2 from "../../public/assets/tick2.svg";

export const MessageListSection = (): React.JSX.Element => {
  return (
    <section className="mt-4 mb-4 flex w-full flex-col gap-3 overflow-hidden rounded-2xl bg-white/60 px-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.15),inset_1px_0_0_rgba(255,255,255,0.12),inset_0_-1px_1px_rgba(0,0,0,0.11),inset_-1px_0_1px_rgba(0,0,0,0.09)] backdrop-blur-sm md:mt-6 md:max-w-[250px] md:gap-4 md:px-6 lg:gap-4 xl:max-w-[308px]">
      <header className="mt-4 flex h-[28px] w-full shrink-0 items-center justify-between md:mt-5 md:h-[30px] lg:mt-6">
        <h1 className="text-base leading-[1.5] font-medium text-(--text-color-black100) md:text-lg lg:text-xl">
          Chat
        </h1>

        <Button
          variant="ghost"
          size="icon"
          className="h-5 w-5 p-0 hover:bg-transparent md:h-6 md:w-6"
        >
          <MenuIcon className="h-5 w-5 md:h-6 md:w-6" />
        </Button>
      </header>

      <div className="flex min-h-0 w-full flex-1 flex-col gap-3 overflow-hidden pb-4 md:gap-4 md:pb-6">
        <div className="relative shrink-0">
          <SearchIcon className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-black/60 md:h-5 md:w-5" />
          <Input
            placeholder="Search"
            className="h-[38px] w-full rounded-[84px] border border-solid border-[#2b49ff17] bg-white py-2 pr-2 pl-9 text-xs font-medium text-black/60 focus-visible:ring-1 focus-visible:ring-offset-0 md:h-[42px] md:pl-10 md:text-sm"
          />
        </div>

        <Tabs
          defaultValue="all"
          className="flex min-h-0 w-full flex-1 flex-col"
        >
          <TabsList className="grid h-8 w-full shrink-0 grid-cols-3 gap-0.5 rounded-none bg-transparent p-0 md:h-9 md:gap-1">
            <TabsTrigger
              value="all"
              className="h-8 rounded-lg px-1.5 text-[11px] leading-[1.3] font-normal shadow-[inset_0_1px_0_rgba(255,255,255,0.15),inset_1px_0_0_rgba(255,255,255,0.12),inset_0_-1px_1px_rgba(0,0,0,0.11),inset_-1px_0_1px_rgba(0,0,0,0.09)] transition-all data-[state=active]:bg-gradient-to-b data-[state=active]:from-[#5c8ff7] data-[state=active]:to-[#276aee] data-[state=active]:text-white data-[state=inactive]:bg-[#e8f0f9] data-[state=inactive]:text-(--text-color-black70) md:h-9 md:px-3 md:text-xs lg:px-4 lg:text-sm"
            >
              All
            </TabsTrigger>
            <TabsTrigger
              value="communities"
              className="h-8 truncate rounded-lg px-1 text-[11px] leading-[1.3] font-normal shadow-[inset_0_1px_0_rgba(255,255,255,0.15),inset_1px_0_0_rgba(255,255,255,0.12),inset_0_-1px_1px_rgba(0,0,0,0.11),inset_-1px_0_1px_rgba(0,0,0,0.09)] transition-all data-[state=active]:bg-gradient-to-b data-[state=active]:from-[#5c8ff7] data-[state=active]:to-[#276aee] data-[state=active]:text-white data-[state=inactive]:bg-[#e8f0f9] data-[state=inactive]:text-(--text-color-black70) md:h-9 md:px-2 md:text-xs lg:px-4 lg:text-sm"
            >
              Communities
            </TabsTrigger>
            <TabsTrigger
              value="dms"
              className="h-8 rounded-lg px-1.5 text-[11px] leading-[1.3] font-normal shadow-[inset_0_1px_0_rgba(255,255,255,0.15),inset_1px_0_0_rgba(255,255,255,0.12),inset_0_-1px_1px_rgba(0,0,0,0.11),inset_-1px_0_1px_rgba(0,0,0,0.09)] transition-all data-[state=active]:bg-gradient-to-b data-[state=active]:from-[#5c8ff7] data-[state=active]:to-[#276aee] data-[state=active]:text-white data-[state=inactive]:bg-[#e8f0f9] data-[state=inactive]:text-(--text-color-black70) md:h-9 md:px-3 md:text-xs lg:px-4 lg:text-sm"
            >
              DM&apos;S
            </TabsTrigger>
          </TabsList>

          <TabsContent
            value="all"
            className="mt-3 min-h-0 flex-1 data-[state=inactive]:hidden md:mt-4"
          >
            <ScrollArea className="h-[calc(100vh-280px)] pr-1 md:h-[calc(100vh-320px)] md:pr-2 lg:h-[calc(100vh-350px)]">
              <div className="flex flex-col gap-3 pb-4 md:gap-4 lg:gap-[22px]">
                {chatList.map((chat) => (
                  <button
                    key={chat.id}
                    className="flex w-full items-start justify-between text-left transition-opacity hover:opacity-80 active:scale-[0.98]"
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-2.5 md:gap-3 lg:gap-4">
                      <Avatar className="h-9 w-9 shrink-0 md:h-10 md:w-10 lg:h-12 lg:w-12">
                        <AvatarImage src={chat.avatar.src} alt={chat.name} />
                        <AvatarFallback className="text-xs md:text-sm">
                          {chat.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>

                      <div className="flex min-w-0 flex-1 flex-col gap-0.5 md:gap-1">
                        <div className="truncate text-xs leading-[1.3] font-medium text-(--text-color-black100) md:text-sm">
                          {chat.name}
                        </div>

                        <div
                          className={`line-clamp-1 overflow-hidden text-ellipsis ${
                            chat.unread
                              ? "text-[9px] leading-[1.4] font-medium text-(--text-color-black100) md:text-[10px]"
                              : "text-[10px] leading-[1.4] font-normal text-[var(--text-color-black50)] md:text-xs"
                          }`}
                        >
                          {chat.message}
                        </div>
                      </div>
                    </div>

                    <div className="ml-1.5 flex shrink-0 flex-col items-end justify-center gap-1.5 md:ml-2 md:gap-2 lg:gap-3">
                      <div className="text-[9px] leading-[1.4] font-medium whitespace-nowrap text-(--text-color-black70) md:text-[10px]">
                        {chat.time}
                      </div>

                      {chat.unread && chat.unreadCount && (
                        <div className="relative h-3 w-3.5 md:h-3.5 md:w-4">
                          <div className="absolute top-0 left-0 h-3 w-3 rounded-[7px] bg-[#3563ef] md:h-3.5 md:w-3.5" />
                          <div className="absolute top-[2px] left-1 w-1 text-[7px] leading-[9px] font-medium text-white md:top-0.5 md:left-[5px] md:text-[8px] md:leading-[11.2px]">
                            {chat.unreadCount}
                          </div>
                        </div>
                      )}

                      {chat.read && (
                        <Image
                          className="h-3.5 w-3.5 md:h-4 md:w-4"
                          alt="Read receipt"
                          src={tick2}
                          width={16}
                          height={16}
                        />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent
            value="communities"
            className="mt-3 min-h-0 flex-1 data-[state=inactive]:hidden md:mt-4"
          >
            <ScrollArea className="h-[calc(100vh-300px)] pr-1 md:h-[calc(100vh-320px)] md:pr-2 lg:h-[calc(100vh-380px)]">
              <div className="flex flex-col gap-3 pb-4 md:gap-4 lg:gap-[22px]">
                {chatList
                  .filter((chat) => chat.type === "community")
                  .map((chat) => (
                    <button
                      key={chat.id}
                      className="flex w-full items-start justify-between text-left transition-opacity hover:opacity-80 active:scale-[0.98]"
                    >
                      <div className="flex min-w-0 flex-1 items-center gap-2.5 md:gap-3 lg:gap-4">
                        <Avatar className="h-9 w-9 shrink-0 md:h-10 md:w-10 lg:h-12 lg:w-12">
                          <AvatarImage src={chat.avatar.src} alt={chat.name} />
                          <AvatarFallback className="text-xs md:text-sm">
                            {chat.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex min-w-0 flex-1 flex-col gap-0.5 md:gap-1">
                          <div className="truncate text-xs leading-[1.3] font-medium text-(--text-color-black100) md:text-sm">
                            {chat.name}
                          </div>
                          <div className="line-clamp-1 overflow-hidden text-[10px] leading-[1.4] font-normal text-ellipsis text-[var(--text-color-black50)] md:text-xs">
                            {chat.message}
                          </div>
                        </div>
                      </div>
                      <div className="ml-1.5 text-[9px] leading-[1.4] font-medium whitespace-nowrap text-(--text-color-black70) md:ml-2 md:text-[10px]">
                        {chat.time}
                      </div>
                    </button>
                  ))}
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent
            value="dms"
            className="mt-3 min-h-0 flex-1 data-[state=inactive]:hidden md:mt-4"
          >
            <ScrollArea className="h-[calc(100vh-300px)] pr-1 md:h-[calc(100vh-320px)] md:pr-2 lg:h-[calc(100vh-380px)]">
              <div className="flex flex-col gap-3 pb-4 md:gap-4 lg:gap-[22px]">
                {chatList
                  .filter((chat) => chat.type === "dm")
                  .map((chat) => (
                    <button
                      key={chat.id}
                      className="flex w-full items-start justify-between text-left transition-opacity hover:opacity-80 active:scale-[0.98]"
                    >
                      <div className="flex min-w-0 flex-1 items-center gap-2.5 md:gap-3 lg:gap-4">
                        <Avatar className="h-9 w-9 shrink-0 md:h-10 md:w-10 lg:h-12 lg:w-12">
                          <AvatarImage src={chat.avatar.src} alt={chat.name} />
                          <AvatarFallback className="text-xs md:text-sm">
                            {chat.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex min-w-0 flex-1 flex-col gap-0.5 md:gap-1">
                          <div className="truncate text-xs leading-[1.3] font-medium text-(--text-color-black100) md:text-sm">
                            {chat.name}
                          </div>
                          <div className="line-clamp-1 overflow-hidden text-[10px] leading-[1.4] font-normal text-ellipsis text-[var(--text-color-black50)] md:text-xs">
                            {chat.message}
                          </div>
                        </div>
                      </div>
                      <div className="ml-1.5 text-[9px] leading-[1.4] font-medium whitespace-nowrap text-(--text-color-black70) md:ml-2 md:text-[10px]">
                        {chat.time}
                      </div>
                    </button>
                  ))}
              </div>
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};
