import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard, Users, GraduationCap, DollarSign, Calendar, BarChart3,
  BookOpen, Library, Bus, Trophy, Compass, Bell, MessageSquare, ClipboardList,
  FileText, LogOut, Settings,
} from "lucide-react";

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
}

const navByRole: Record<string, NavItem[]> = {
  admin: [
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { label: "Students", href: "/dashboard/students", icon: Users },
    { label: "Teachers", href: "/dashboard/teachers", icon: GraduationCap },
    { label: "Fee Management", href: "/dashboard/fees", icon: DollarSign },
    { label: "Attendance", href: "/dashboard/attendance", icon: ClipboardList },
    { label: "Events", href: "/dashboard/events", icon: Calendar },
    { label: "Transport", href: "/dashboard/transport", icon: Bus },
    { label: "Library", href: "/dashboard/library", icon: Library },
    { label: "Clubs", href: "/dashboard/clubs", icon: Compass },
    { label: "Trips", href: "/dashboard/trips", icon: Compass },
    { label: "Reports", href: "/dashboard/reports", icon: BarChart3 },
  ],
  teacher: [
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { label: "Attendance", href: "/dashboard/attendance", icon: ClipboardList },
    { label: "Study Materials", href: "/dashboard/materials", icon: BookOpen },
    { label: "Syllabus", href: "/dashboard/syllabus", icon: FileText },
    { label: "Exam Results", href: "/dashboard/results", icon: BarChart3 },
    { label: "Clubs", href: "/dashboard/clubs", icon: Compass },
    { label: "Messages", href: "/dashboard/messages", icon: MessageSquare },
  ],
  parent: [
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { label: "Fees", href: "/dashboard/fees", icon: DollarSign },
    { label: "Attendance", href: "/dashboard/attendance", icon: ClipboardList },
    { label: "Performance", href: "/dashboard/performance", icon: BarChart3 },
    { label: "Messages", href: "/dashboard/messages", icon: MessageSquare },
    { label: "Trips", href: "/dashboard/trips", icon: Compass },
    { label: "Clubs", href: "/dashboard/clubs", icon: Compass },
  ],
  student: [
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { label: "Attendance", href: "/dashboard/attendance", icon: ClipboardList },
    { label: "Materials", href: "/dashboard/materials", icon: BookOpen },
    { label: "Syllabus", href: "/dashboard/syllabus", icon: FileText },
    { label: "Performance", href: "/dashboard/performance", icon: BarChart3 },
    { label: "Leaderboard", href: "/dashboard/leaderboard", icon: Trophy },
    { label: "Announcements", href: "/dashboard/announcements", icon: Bell },
  ],
};

const AppSidebar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const items = navByRole[user?.role || "student"] || [];

  return (
    <aside className="w-60 h-screen sticky top-0 flex flex-col bg-sidebar border-r border-sidebar-border">
      {/* Logo */}
      <div className="p-6 flex items-center gap-2">
        <GraduationCap className="h-7 w-7 text-sidebar-primary" />
        <span className="text-lg font-bold text-sidebar-foreground">SchoolSync</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto">
        {items.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent"
              )}
            >
              <item.icon className="h-4 w-4 shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* User */}
      <div className="p-3 border-t border-sidebar-border">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-8 h-8 rounded-full bg-sidebar-primary flex items-center justify-center text-sidebar-primary-foreground text-xs font-bold">
            {user?.name?.charAt(0) || "U"}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-sidebar-foreground truncate">{user?.name}</p>
            <p className="text-xs text-muted-foreground capitalize">{user?.role}</p>
          </div>
        </div>
        <div className="flex gap-1 mt-1">
          <button
            onClick={logout}
            className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </div>
    </aside>
  );
};

export default AppSidebar;
