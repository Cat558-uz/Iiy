"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Terminal, ShieldCheck, UserPlus, ScrollText } from "lucide-react"
import { cn } from "@/lib/utils"

export function DashboardNav({ guildId }: { guildId: string }) {
  const pathname = usePathname()
  const base = `/dashboard/${guildId}`

  const items = [
    { href: base, label: "Visão geral", icon: LayoutDashboard, exact: true },
    { href: `${base}/comandos`, label: "Comandos", icon: Terminal },
    { href: `${base}/moderacao`, label: "Moderação", icon: ShieldCheck },
    { href: `${base}/boas-vindas`, label: "Boas-vindas", icon: UserPlus },
    { href: `${base}/logs`, label: "Logs", icon: ScrollText },
  ]

  return (
    <nav className="flex gap-1 overflow-x-auto md:flex-col md:gap-1 md:overflow-visible">
      {items.map((item) => {
        const active = item.exact ? pathname === item.href : pathname.startsWith(item.href)
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              active
                ? "bg-primary/15 text-primary"
                : "text-muted-foreground hover:bg-accent hover:text-foreground",
            )}
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}
