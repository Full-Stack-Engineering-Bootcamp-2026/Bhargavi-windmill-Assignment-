import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import AppSidebar from "@/components/app-sidebar";
import Navbar from "@/components/Navbar"; // 👈 your file
import { Outlet } from "react-router-dom";

export default function MainLayout() {
  return (
    <SidebarProvider>

      {/* Sidebar */}
      <AppSidebar />

      {/* Main Content */}
      <SidebarInset>

        {/* Navbar */}
        <Navbar />

        {/* Page Content */}
        {/* <div className="p-6">
          <Outlet />
        </div> */}
        <div className="flex-1 overflow-y-auto p-6">
    <Outlet />
  </div>

      </SidebarInset>

    </SidebarProvider>
  );
}