import { SearchIcon } from "lucide-react";
import { Input } from "../ui/input";

export default function SearchBox() {
  return (
    <div className="border-shadow relative flex h-full items-center rounded-2xl md:max-w-[200px] lg:max-w-[305px]">
      <SearchIcon className="pointer-events-none absolute left-4 h-5 w-5 text-gray-500" />
      <Input
        type="text"
        placeholder="Search"
        className="h-full w-full rounded-full border-none bg-[#e8f0fe] pr-4 pl-12 text-gray-700 placeholder:text-gray-500 focus-visible:ring-0 focus-visible:ring-offset-0"
      />
    </div>
  );
}
