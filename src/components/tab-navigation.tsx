"use client";

import { cn } from "@/lib/utils";
import { HomeIcon, Slice, User2, Users2 } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { label: "Inicio", href: "/", icon: <HomeIcon /> },
  { label: "Pacientes", href: "/pacientes", icon: <Users2 /> },
  { label: "Cirugias", href: "/cirugias", icon: <Slice /> },
  { label: "Perfil", href: "/perfil", icon: <User2 /> },
];

export function TabNavigation() {
  const pathname = usePathname();
  return (
    <div
      className={`fixed bottom-0 z-50 w-full bg-white px-4 py-2 shadow-sm grid grid-cols-4 text-center border-t`}
    >
      {tabs.map((tab) => {
        const isActive =
          tab.href === "/" ? pathname === "/" : pathname.startsWith(tab.href);

        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={cn(
              "text-xs font-medium flex flex-col items-center justify-center",
              isActive && "text-accent",
            )}
          >
            {tab.icon}
            {tab.label}
          </Link>
        );
      })}
    </div>
  );
}
