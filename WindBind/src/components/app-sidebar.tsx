import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar"

import { NavLink } from "react-router-dom"
import {
  LayoutDashboard,
  FileText,
  CreditCard,
  BarChart3,
  Square,
  Layers,
  Table,
  User,
  ChevronDown,
} from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function AppSidebar() {
  const navClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-all ${
    isActive
      ? "bg-muted text-foreground font-medium"
      : "text-muted-foreground hover:text-foreground hover:bg-accent"
  }`

  return (
    <Sidebar className="bg-[#111827] border-r">
      
      {/* HEADER */}
      <SidebarHeader>
        <h1 className="px-4 py-4 text-xl font-bold">Windmill</h1>
      </SidebarHeader>

      {/* CONTENT */}
      <SidebarContent>
        <div className="flex flex-col gap-2 px-4">

          <NavLink to="/" className={navClass}>
            <LayoutDashboard className="h-5 w-5" />
            Dashboard
          </NavLink>

          <NavLink to="/forms" className={navClass}>
            <FileText className="h-5 w-5" />
            Forms
          </NavLink>

          <NavLink to="/cards" className={navClass}>
            <CreditCard className="h-5 w-5" />
            Cards
          </NavLink>

          <NavLink to="/charts" className={navClass}>
            <BarChart3 className="h-5 w-5" />
            Charts
          </NavLink>

          <NavLink to="/buttons" className={navClass}>
            <Square className="h-5 w-5" />
            Buttons
          </NavLink>

          <NavLink to="/modals" className={navClass}>
            <Layers className="h-5 w-5" />
            Modals
          </NavLink>

          <NavLink to="/tables" className={navClass}>
            <Table className="h-5 w-5" />
            Tables
          </NavLink>

          {/* PAGES DROPDOWN */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="flex items-center justify-between px-3 py-2 rounded-md text-gray-400 hover:text-white hover:bg-muted cursor-pointer">
                <div className="flex items-center gap-3">
                  <User className="h-5 w-5" />
                  Pages
                </div>
                <ChevronDown className="h-5 w-5" />
              </div>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="start" className="w-48">
              <DropdownMenuItem asChild>
                <NavLink to="/login">Login</NavLink>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <NavLink to="/create-account">Create Account</NavLink>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <NavLink to="/forgot-password">Forgot Password</NavLink>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <NavLink to="/404">404 Page</NavLink>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

        </div>
      </SidebarContent>

      {/* FOOTER */}
      <SidebarFooter>
        <div className="p-4">
          <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg font-medium flex items-center justify-center gap-2">
            Create account <span>+</span>
          </button>
        </div>
      </SidebarFooter>

    </Sidebar>
  )
}