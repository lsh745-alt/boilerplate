import type { ReactNode } from "react"
import { redirect } from "next/navigation"
import { Menu } from "lucide-react"

import { auth } from "@/lib/auth"
import { Sidebar } from "@/components/app/sidebar"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"

function getInitials(name?: string | null, email?: string | null) {
  const base = (name ?? email ?? "?").trim()
  const parts = base.split(/\s+/)
  if (parts.length > 1) {
    return `${parts[0][0] ?? "?"}${parts[1][0] ?? ""}`.toUpperCase()
  }
  return (base.slice(0, 2) || "?").toUpperCase()
}

export default async function AppLayout({
  children,
}: {
  children: ReactNode
}) {
  const session = await auth()
  if (!session?.user) redirect("/login")

  const initials = getInitials(session.user.name, session.user.email)

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-50">
      <div className="hidden md:block">
        <Sidebar />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-white/10 bg-slate-950/85 px-4 backdrop-blur">
          <div className="flex items-center gap-3">
            <Sheet>
              <SheetTrigger
                className="md:hidden"
                render={
                  <Button variant="ghost" size="icon">
                    <Menu className="h-5 w-5" />
                  </Button>
                }
              />
              <SheetContent side="left" className="w-64 p-0">
                <Sidebar />
              </SheetContent>
            </Sheet>
            <div className="hidden sm:block">
              <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
                Team queue
              </p>
              <p className="text-sm text-slate-200">Triage, assign, resolve.</p>
            </div>
          </div>

          <Avatar className="h-8 w-8 border border-white/10">
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
        </header>

        <main className="min-w-0 flex-1 overflow-auto bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.16),transparent_32%),linear-gradient(180deg,#0f172a_0%,#020617_100%)] p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
