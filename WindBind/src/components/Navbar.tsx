import { ModeToggle } from "./mode-toggle";
import { Input } from "./ui/input";
import { SidebarTrigger } from "@/components/ui/sidebar";

import { MdNotifications } from "react-icons/md";
import { FaUserCircle } from "react-icons/fa";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    // <div className="flex items-center justify-between px-6 h-16 border-b 
    // bg-white text-black border-gray-200
    // dark:bg-[#151517] dark:text-white dark:border-gray-800">

    <div className="sticky top-0 z-50 flex items-center justify-between px-6 h-16 border-b 
bg-white text-black border-gray-200
dark:bg-[#151517] dark:text-white dark:border-gray-800">
      {/* LEFT SECTION */}
      <div className="flex items-center gap-4">
        <SidebarTrigger />
        <h1 className="text-lg font-semibold hidden sm:block"></h1>
      </div>

      {/* CENTER SEARCH */}
      <div className="flex-1 flex justify-center px-4">
        <div className="w-full max-w-lg">
          <Input
            placeholder="Search for projects"
            className="
              bg-gray-100 text-black placeholder:text-gray-500
              dark:bg-[#1f2937] dark:text-gray-300 dark:placeholder:text-gray-400
              border-none focus-visible:ring-0
            "
          />
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex items-center gap-6">

        <ModeToggle />

        <Popover>
          <PopoverTrigger asChild>
            <button className="relative">
              <MdNotifications className="w-6 h-6 text-gray-600 dark:text-gray-300" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1 rounded-full">
                3
              </span>
            </button>
          </PopoverTrigger>

          <PopoverContent className="w-[180px]">
    <div className="flex flex-col gap-2 text-sm">
      <p className="font-semibold">Notifications</p>
      <p>Messages</p>
      <p>Sales</p>
      <p>Alert</p>
    </div>
  </PopoverContent>
        </Popover>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button>
              <FaUserCircle className="w-7 h-7 text-gray-600 dark:text-gray-300" />
            </button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem>
              <Link to="#">Profile</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Link to="#">Settings</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Link to="#">Logout</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

      </div>
    </div>
  );
}