"use client";

// import type React from "react";

import { useState, useEffect } from "react";
import {
  ChevronDown,
  ChevronRight,
  Home,
  Users,
  Trash2,
  BarChart3,
  Settings,
  CreditCard,
  FileText,
  UserCheck,
  Package,
  TrendingUp,
  UserCircle,
  TrashIcon,
  CylinderIcon,
  LayoutList,
  SaveIcon,
  Wallet2Icon,
  User2Icon,
  UserCog2,
  UsersRoundIcon,
  UserSquare,
  UserCheck2Icon,
  LucideTrash,
  LeafIcon,
  LucideGhost,
  ListChecks,
  List,
  LeafyGreenIcon,
  LucideFactory,
  LucideLeaf,
  ListIcon,
  FactoryIcon,
  CalculatorIcon,
  Warehouse,
  BatteryWarning,
  BatteryChargingIcon,
  BatteryLow,
  Battery,
  DatabaseIcon,
  LocateIcon,
  PowerSquareIcon,
  MailPlusIcon,
  MessageCirclePlusIcon,
  SirenIcon,
  MapPin,
  Banknote,
  Landmark,
  Paperclip,
  MapIcon,
  ShieldPlus,
  ShieldCheck,
  MegaphoneIcon,
} from "lucide-react";
// import { cn } from "../lib/utils";
// import { cn } from "@/lib/utils";
import { cn } from "@/lib/utils";
import React from "react";
import { useAuth } from "@/context/AuthContext";
import { Link, useRouter, useLocation } from "@tanstack/react-router";

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  href?: string;
  children?: MenuItem[];
}

const menuItems: MenuItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: <Home className="w-5 h-5" />,
    href: "/",
  },
];

interface SidebarProps {
  className?: string;
}

export function SidebarAdmin({ className }: SidebarProps) {
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const { user } = useAuth();
  const location = useLocation();

  // Function to find parent menu items for a given route
  const findParentMenus = (currentPath: string): string[] => {
    const parents: string[] = [];

    const findParentsRecursive = (items: MenuItem[], targetPath: string) => {
      for (const item of items) {
        if (item.children) {
          // Check if any child matches the current path
          const hasMatchingChild = item.children.some(
            (child) =>
              child.href === targetPath ||
              (child.children && findParentsRecursive([child], targetPath))
          );

          if (hasMatchingChild) {
            parents.push(item.id);
            // Recursively find parents of this parent
            findParentsRecursive(menuItems, item.id);
          }
        }
      }
    };

    findParentsRecursive(menuItems, currentPath);
    return parents;
  };

  // Auto-expand parent menus based on current route
  useEffect(() => {
    const currentPath = location.pathname;
    const parentMenus = findParentMenus(currentPath);

    if (parentMenus.length > 0) {
      setExpandedItems((prev) => {
        const newExpanded = [...new Set([...prev, ...parentMenus])];
        return newExpanded;
      });
    }
  }, [location.pathname]);

  const toggleExpanded = (itemId: string) => {
    setExpandedItems((prev) =>
      prev.includes(itemId)
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId]
    );
  };

  const renderMenuItem = (item: MenuItem, level = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedItems.includes(item.id);
    const paddingLeft = level === 0 ? "pl-4" : "pl-8";

    const content = (
      <div
        className={cn(
          "flex items-center justify-between py-2 px-2 mx-2 rounded-lg cursor-pointer transition-colors hover:bg-accent hover:text-accent-foreground",
          paddingLeft,
          level > 0 && "text-sm"
        )}
        onClick={() => (hasChildren ? toggleExpanded(item.id) : undefined)}
      >
        <div className="flex items-center gap-3">
          {item.icon}
          <span className="font-medium">{item.label}</span>
        </div>
        {hasChildren && (
          <div className="transition-transform duration-200">
            {isExpanded ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </div>
        )}
      </div>
    );

    return (
      <div key={item.id}>
        {item.href ? (
          <Link
            to={item.href}
            className="block"
            activeProps={{
              className:
                "bg-accent text-accent-foreground font-semibold rounded-lg",
            }}
          >
            {content}
          </Link>
        ) : (
          content
        )}

        {hasChildren && isExpanded && (
          <div className="mt-1 space-y-1">
            {item.children?.map((child) => renderMenuItem(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      className={cn(
        "w-64 bg-card border-r border-border h-screen overflow-y-auto",
        className
      )}
    >
      <div className="p-4 border-b border-border">
        <h2 className="truncate max-w-[260px] text-lg font-bold text-foreground capitalize">
          {user?.profile.bank_sampah.name}
        </h2>
        <p className="text-sm text-muted-foreground">Dashboard</p>
      </div>

      <nav className="py-4">
        <div className="space-y-1">
          {menuItems.map((item) => renderMenuItem(item))}
        </div>
      </nav>
    </div>
  );
}
