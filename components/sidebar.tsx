"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Calendar,
  CalendarDays,
  Users,
  Shield,
  Settings,
  ChevronLeft,
  ChevronRight,
  Car,
  LayoutDashboard,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const navigation = [
  {
    name: "Genel Bakış",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Günlük Kayıtlar",
    href: "/dashboard/gunluk-kayitlar",
    icon: Calendar,
  },
  {
    name: "Aylık Raporlar",
    href: "/dashboard/aylik-raporlar",
    icon: CalendarDays,
  },
  {
    name: "Abone Yönetimi",
    href: "/dashboard/abone-yonetimi",
    icon: Users,
  },
  {
    name: "Kullanıcı Erişim",
    href: "/dashboard/kullanici-erisim",
    icon: Shield,
  },
  {
    name: "Ayarlar",
    href: "/dashboard/ayarlar",
    icon: Settings,
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-50 flex flex-col bg-sidebar border-r border-sidebar-border transition-all duration-300",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center gap-3 px-4 border-b border-sidebar-border">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
          <Car className="h-5 w-5 text-primary-foreground" />
        </div>
        {!collapsed && (
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-sidebar-foreground">
              MT9 Tech
            </span>
            <span className="text-xs text-sidebar-foreground/60">
              ALPR Sistemi
            </span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        {navigation.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
              )}
            >
              <item.icon className="h-5 w-5 shrink-0" />
              {!collapsed && <span>{item.name}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Collapse Toggle */}
      <div className="p-2 border-t border-sidebar-border">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCollapsed(!collapsed)}
          className="w-full justify-center text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <>
              <ChevronLeft className="h-4 w-4 mr-2" />
              <span>Daralt</span>
            </>
          )}
        </Button>
      </div>
    </aside>
  );
}
