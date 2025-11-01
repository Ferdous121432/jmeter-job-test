import { ChatSection } from "@/components/chatbox/chat-section";
import { MessageListSection } from "@/components/chatbox/message-list-section";
import { ProfileSection } from "@/components/chatbox/profile-section";
import { Menu } from "@/components/shared/menu-content";

export const metadata = {
  title: "Full Chat",
  description: "Full chat interface with messages, chat, and profile sections",
};

export default function Home() {
  return (
    <div className="relative">
      <main className="lg:8 relative z-10 mx-4 flex justify-center gap-4 md:gap-6 xl:gap-10">
        <Menu />
        <div className="flex h-[calc(100dvh-115px)] w-full max-w-7xl gap-4 overflow-hidden rounded-3xl bg-(--whitebg) px-6 shadow-[inset_0_0_0_2px_rgba(255,255,255,0.4),0_0_1px_rgba(255,255,255,0.3)]">
          <MessageListSection />
          <ChatSection />
          <ProfileSection />
        </div>
      </main>
    </div>
  );
}
