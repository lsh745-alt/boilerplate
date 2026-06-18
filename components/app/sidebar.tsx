"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { CheckSquare, FolderKanban, LayoutDashboard } from "lucide-react"

import { cn } from "@/lib/utils"

const navItems = [
  { href: "/issues", label: "Issues", icon: CheckSquare },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/projects", label: "Projects", icon: FolderKanban },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="flex h-full w-64 flex-col border-r border-white/10 bg-slate-950 px-4 py-5 text-slate-200">
      <div className="mb-8 space-y-1 px-2">
        <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
          Team queue
        </p>
        <h1 className="text-xl font-semibold text-white">Work Queue</h1>
      </div>

      <nav className="space-y-1">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-white/10 text-white"
                  : "text-slate-300 hover:bg-white/5 hover:text-white",
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
