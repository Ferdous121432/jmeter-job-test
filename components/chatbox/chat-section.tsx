import React, { JSX } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import Image from "next/image";
import { chatMessages } from "@/lib/constants/mockdata";
import type { StaticImageData } from "next/image";
import { ScrollArea } from "../ui/scroll-area";

import bg19 from "../../public/assets/backgroun19.png";
import more from "../../public/assets/more.svg";
import ChatProfileHeader from "./chat-profile-header";
import ChatInputContainer from "./chat-input-containter";
import TextMoreOptions from "./text-more-options";
import tickdouble from "@/public/assets/icons/tickdouble.svg";

interface ChatMessage {
  id: number;
  type: string;
  text: string;
  time: string;
  hasAvatar: boolean;
  avatarSrc?: StaticImageData;
}

export const ChatSection = (): JSX.Element => {
  return (
    <section className="relative mt-6 mb-4 w-full min-w-[500px] overflow-hidden rounded-2xl bg-white/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.15),inset_1px_0_0_rgba(255,255,255,0.12),inset_0_-1px_1px_rgba(0,0,0,0.11),inset_-1px_0_1px_rgba(0,0,0,0.09)] backdrop-blur-[2px] backdrop-brightness-[98%] backdrop-hue-rotate-[-4.6deg]">
      <Image
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-100"
        alt="Background"
        src={bg19}
        fill
        priority
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
      <ChatProfileHeader />

      <div className="absolute top-[692px] left-[95px] h-[274px] w-[500px] rounded-[176px/137px] bg-[linear-gradient(90deg,rgba(104,176,234,1)_12%,rgba(157,208,253,1)_50%,rgba(104,176,234,1)_90%)] blur-[47px]" />

      <div className="absolute top-[120px] right-0 bottom-[100px] left-0 px-6">
        <ScrollArea className="h-full">
          <div className="flex flex-col gap-5 pb-4">
            {chatMessages.map((message: ChatMessage) => (
              <React.Fragment key={message.id}>
                {message.type === "sent" ? (
                  <div className="relative inline-flex flex-col items-end gap-2 self-end">
                    <div className="relative max-w-[300px] min-w-[213px] overflow-hidden rounded-2xl bg-[linear-gradient(178deg,rgba(92,143,247,1)_0%,rgba(39,106,238,1)_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.15),inset_1px_0_0_rgba(255,255,255,0.12),inset_0_-1px_1px_rgba(0,0,0,0.11),inset_-1px_0_1px_rgba(0,0,0,0.09)] backdrop-blur-[2px] backdrop-brightness-[98%] backdrop-hue-rotate-[-4.6deg]">
                      <div className="inline-flex items-start gap-4 p-4">
                        <p className="relative flex w-fit items-center justify-center text-xs leading-[1.4] font-normal text-white">
                          {message.text}
                        </p>
                        <Image
                          className="relative aspect-[1] h-4 w-4 shrink-0"
                          alt="Tick double"
                          src={tickdouble}
                          width={16}
                          height={16}
                        />
                      </div>
                    </div>

                    {message.id === 1 && (
                      <Image
                        className="absolute top-[calc(50%-15px)] left-[-15px] aspect-[1] h-4 w-4"
                        alt="More vertical"
                        src={more}
                      />
                    )}

                    {message.id === 1 && <TextMoreOptions />}

                    <time className="relative flex items-center justify-center self-stretch text-right text-[10px] leading-[14px] font-normal text-(--text-color-black70)">
                      {message.time}
                    </time>
                  </div>
                ) : (
                  <div className="inline-flex items-start gap-3 self-start">
                    {message.hasAvatar && (
                      <div className="relative aspect-[1] h-10 w-10 shrink-0 rounded-[44px] bg-transparent shadow-[inset_0_1px_0_rgba(255,255,255,0.15),inset_1px_0_0_rgba(255,255,255,0.12),inset_0_-1px_1px_rgba(0,0,0,0.11),inset_-1px_0_1px_rgba(0,0,0,0.09)] backdrop-blur-[2px] backdrop-brightness-[98%] backdrop-hue-rotate-[-4.6deg]">
                        <Avatar className="absolute top-[calc(50%-18px)] left-[calc(50%-18px)] h-9 w-9">
                          <AvatarImage
                            src={message.avatarSrc?.src ?? ""}
                            alt="Avatar"
                          />
                          <AvatarFallback>KR</AvatarFallback>
                        </Avatar>
                        <div className="absolute top-[30px] left-7 h-2.5 w-2.5 rounded-[5px] border-[1.25px] border-solid border-[var(--whitewhite)] bg-[var(--lighter-green)]" />
                      </div>
                    )}
                    <div className="relative flex max-w-[320px] flex-col items-start gap-2">
                      <div className="relative min-h-12 w-full self-stretch overflow-hidden rounded-2xl bg-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.15),inset_1px_0_0_rgba(255,255,255,0.12),inset_0_-1px_1px_rgba(0,0,0,0.11),inset_-1px_0_1px_rgba(0,0,0,0.09)] backdrop-blur-[2px] backdrop-brightness-[98%] backdrop-hue-rotate-[-4.6deg]">
                        <p className="flex items-center justify-center p-4 text-xs leading-[1.4] font-normal text-(--text-color-black100)">
                          {message.text}
                        </p>
                      </div>
                      <time className="relative flex items-start justify-center self-stretch text-[10px] leading-[14px] font-normal text-(--text-color-black70)">
                        {message.time}
                      </time>
                    </div>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </ScrollArea>
      </div>

      <ChatInputContainer />
    </section>
  );
};
