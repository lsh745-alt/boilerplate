"use client"

import { useActionState } from "react"

import { loginAction } from "@/lib/actions/auth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(loginAction, undefined)

  return (
    <div className="grid min-h-screen grid-cols-1 bg-slate-950 text-slate-50 lg:grid-cols-[1.1fr_0.9fr]">
      <section className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.38),transparent_35%),linear-gradient(135deg,#0f172a_0%,#020617_70%)] px-6 py-14 lg:border-b-0 lg:border-r lg:px-10">
        <div className="absolute inset-0 bg-[linear-gradient(transparent_1px,rgba(255,255,255,0.05)_1px),linear-gradient(90deg,transparent_1px,rgba(255,255,255,0.05)_1px)] bg-[size:24px_24px] opacity-30" />
        <div className="relative z-10 max-w-xl space-y-8">
          <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
            Work Queue
          </p>
          <div className="space-y-4">
            <h1 className="max-w-lg text-4xl font-semibold tracking-tight sm:text-5xl">
              Keep issue handling short, visible, and boring.
            </h1>
            <p className="max-w-lg text-sm leading-6 text-slate-300 sm:text-base">
              One inbox for tracker issues, PLM handoffs, status changes, and the
              note trail your team needs when something slips.
            </p>
          </div>
          <div className="grid gap-3 text-sm text-slate-300 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-slate-100">Single inbox</p>
              <p className="mt-1 text-xs leading-5">Stop bouncing between tools to understand what is stuck.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-slate-100">Fast triage</p>
              <p className="mt-1 text-xs leading-5">Assign, update, and leave a note in one pass.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-slate-100">Visible history</p>
              <p className="mt-1 text-xs leading-5">Keep the next person from asking the same question twice.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="flex items-center justify-center px-6 py-14">
        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/30 backdrop-blur">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
              Sign in
            </p>
            <h2 className="text-2xl font-semibold text-white">Enter the queue</h2>
            <p className="text-sm text-slate-300">
              Use your team account to open the issue inbox.
            </p>
          </div>

          <form action={formAction} className="mt-8 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-200">
                Email
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                placeholder="admin@example.com"
                className="border-white/10 bg-white/5 text-white placeholder:text-slate-500"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-slate-200">
                Password
              </Label>
              <Input
                id="password"
                name="password"
                type="password"
                required
                placeholder="admin1234"
                className="border-white/10 bg-white/5 text-white placeholder:text-slate-500"
              />
            </div>

            {state?.error ? (
              <p className="text-sm text-red-300">{state.error}</p>
            ) : null}

            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending ? "Signing in..." : "Sign in"}
            </Button>
          </form>
        </div>
      </section>
    </div>
  )
}
