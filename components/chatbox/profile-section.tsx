import {
  FileTextIcon,
  ImageIcon,
  MapPinIcon,
  PlaySquareIcon,
} from "lucide-react";
import React from "react";
import { Button } from "../ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { ScrollArea } from "../ui/scroll-area";
import Image from "next/image";
import { photoData } from "@/lib/constants/mockdata";
import line484 from "../../public/assets/line-484.svg";
import avatat2 from "../../public/assets/avater-img-2.png";

export const ProfileSection = (): React.JSX.Element => {
  return (
    <section className="mt-4 mb-4 hidden w-full max-w-full flex-col overflow-hidden rounded-2xl bg-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.15),inset_1px_0_0_rgba(255,255,255,0.12),inset_0_-1px_1px_rgba(0,0,0,0.11),inset_-1px_0_1px_rgba(0,0,0,0.09)] backdrop-blur-[2px] backdrop-brightness-80 backdrop-hue-rotate-[-4.6deg] backdrop-saturate-98 md:mt-6 md:max-w-[287px] lg:flex">
      <>
        <header className="px-4 pt-4 md:px-6 md:pt-6">
          <h2 className="text-base font-medium text-(--text-color-black100)">
            Profile
          </h2>
        </header>
        <div className="mt-4 flex justify-center md:mt-6">
          <div className="relative h-16 w-16 rounded-[44px] bg-transparent shadow-[inset_0_1px_0_rgba(255,255,255,0.15),inset_1px_0_0_rgba(255,255,255,0.12),inset_0_-1px_1px_rgba(0,0,0,0.11),inset_-1px_0_1px_rgba(0,0,0,0.09)] backdrop-blur-[2px] backdrop-brightness-[80%] backdrop-hue-rotate-[-4.6deg] backdrop-saturate-[98%]">
            <Image
              className="absolute top-1 left-1 h-14 w-14 rounded-full object-cover"
              alt="Kevin Robertson profile"
              src={avatat2}
              width={56}
              height={56}
            />
            <div className="absolute top-1 left-12 flex h-3 w-3 rounded-[44px] bg-transparent shadow-[inset_0_1px_0_rgba(255,255,255,0.15),inset_1px_0_0_rgba(255,255,255,0.12),inset_0_-1px_1px_rgba(0,0,0,0.11),inset_-1px_0_1px_rgba(0,0,0,0.09)] backdrop-blur-[2px] backdrop-brightness-[80%] backdrop-hue-rotate-[-4.6deg] backdrop-saturate-[98%]">
              <div className="mt-px ml-px h-2.5 w-2.5 rounded-[5px] bg-[var(--lighter-green)]" />
            </div>
          </div>
        </div>
        <div className="mt-3 flex flex-col items-center gap-4 px-4 md:gap-5 md:px-6">
          <div className="flex w-full flex-col items-center gap-3 md:gap-4">
            <div className="flex flex-col items-center gap-0.5">
              <h3 className="text-lg leading-[1.4] font-medium text-black">
                Kevin Robertson
              </h3>
              <div className="flex items-center justify-center gap-0.5">
                <MapPinIcon className="h-3.5 w-3.5 text-[#59616c]" />
                <span className="text-center text-sm leading-[1.3] font-normal whitespace-nowrap text-[#59616c]">
                  San Diego, CA
                </span>
              </div>
            </div>

            <p className="text-center text-xs leading-[1.4] font-normal text-[#59616c]">
              WR | San Diego High | 6&#39;1&quot; 185 | All-League &apos;24 |
              Speed &amp; hands.
            </p>
          </div>

          <Button className="inline-flex h-auto items-center justify-center gap-1.5 rounded-[64px] border-t border-solid border-[var(--p-button-stoke)] bg-gradient-to-b from-[#5c8ff7] to-[#276aee] px-4 py-2.5 text-[10px] leading-normal font-medium whitespace-nowrap text-white hover:opacity-90">
            View Profile
          </Button>
        </div>
        <div className="mt-8 flex justify-center md:mt-[42px]">
          <Image
            className="h-px w-[235px] object-cover"
            alt="Divider line"
            src={line484}
            width={235}
            height={1}
          />
        </div>
      </>

      <div className="mt-4 flex min-h-0 flex-1 flex-col px-4 pb-4 md:mt-6 md:px-6 md:pb-6">
        <Tabs
          defaultValue="photos"
          className="flex min-h-0 w-full flex-1 flex-col"
        >
          <TabsList className="h-auto w-full shrink-0 justify-between gap-0 rounded-none border-b border-[#dbe6ff] bg-transparent p-0">
            <TabsTrigger
              value="videos"
              className="h-auto flex-1 rounded-none border-b-[3px] border-transparent bg-transparent px-2 pt-0 pb-3 text-[#59616c] data-[state=active]:border-b-[3px] data-[state=active]:border-[#5c8ff7] data-[state=active]:bg-transparent data-[state=active]:text-[#5c8ff7] data-[state=active]:shadow-none md:px-4"
            >
              <PlaySquareIcon className="h-4 w-4 md:h-5 md:w-5" />
            </TabsTrigger>
            <TabsTrigger
              value="photos"
              className="h-auto flex-1 rounded-none border-b-[3px] border-transparent bg-transparent px-4 pt-0 pb-3 text-[#59616c] data-[state=active]:border-b-[3px] data-[state=active]:border-[#5c8ff7] data-[state=active]:bg-transparent data-[state=active]:text-[#5c8ff7] data-[state=active]:shadow-none md:px-6"
            >
              <ImageIcon className="h-4 w-4 md:h-5 md:w-5" />
            </TabsTrigger>
            <TabsTrigger
              value="documents"
              className="h-auto flex-1 rounded-none border-b-[3px] border-transparent bg-transparent px-2 pt-0 pb-3 text-[#59616c] data-[state=active]:border-b-[3px] data-[state=active]:border-[#5c8ff7] data-[state=active]:bg-transparent data-[state=active]:text-[#5c8ff7] data-[state=active]:shadow-none md:px-4"
            >
              <FileTextIcon className="h-4 w-4 md:h-5 md:w-5" />
            </TabsTrigger>
          </TabsList>

          <TabsContent value="photos" className="mt-4 min-h-0 flex-1 md:mt-6">
            <ScrollArea className="h-[300px] pr-2 md:h-[calc(100vh-550px)]">
              <div className="flex flex-col gap-4">
                <h4 className="text-base leading-normal font-medium text-(--text-color-black100)">
                  Photos
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {photoData.map((photo, index) => (
                    <Image
                      key={index}
                      className="h-[76px] w-full rounded object-cover"
                      alt={photo.alt}
                      src={photo.src}
                      width={120}
                      height={76}
                    />
                  ))}
                </div>
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="videos" className="mt-4 min-h-0 flex-1 md:mt-6">
            <ScrollArea className="h-[300px] pr-2 md:h-[calc(100vh-550px)]">
              <div className="flex flex-col gap-4">
                <h4 className="text-base leading-normal font-medium text-(--text-color-black100)">
                  Videos
                </h4>
                <p className="text-sm text-[#59616c]">No videos available</p>
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent
            value="documents"
            className="mt-4 min-h-0 flex-1 md:mt-6"
          >
            <ScrollArea className="h-[300px] pr-2 md:h-[calc(100vh-550px)]">
              <div className="flex flex-col gap-4">
                <h4 className="text-base leading-normal font-medium text-(--text-color-black100)">
                  Documents
                </h4>
                <p className="text-sm text-[#59616c]">No documents available</p>
              </div>
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};
