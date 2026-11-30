import type { ReactNode } from "react"
import { NavLink, Outlet, useNavigate } from "react-router"
import { Bell, ChevronLeft, LogOut } from "lucide-react"
import Logo from "@/components/common/Logo"
import Text from "@/components/ui/Text"
import Button from "@/components/ui/Button"
import cn from "@/utils/cn"
import { notify } from "@/components/ui/Toaster"

/* ---------- Web portal layout (customer / carrier) ---------- */
export function PortalLayout({
  base,
  label,
  user,
  org,
  nav,
}: {
  base: string
  label: string
  user: string
  org: string
  nav: [string, string][]
}) {
  const go = useNavigate()
  return (
    <div className="flex h-full flex-col bg-canvas">
      <header className="flex h-16 shrink-0 items-center gap-8 bg-sidebar px-6">
        <div className="flex items-center gap-3">
          <div className="w-28"><Logo /></div>
          <span className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-bold tracking-wide text-white/70">{label}</span>
        </div>
        <nav className="flex h-full items-center gap-1">
          {nav.map(([to, text]) => (
            <NavLink
              key={to}
              to={`${base}${to}`}
              end={to === ""}
              className={({ isActive }) =>
                cn(
                  "flex h-full items-center border-b-2 px-3 text-sm font-semibold transition-colors",
                  isActive ? "border-brand text-white" : "border-transparent text-white/55 hover:text-white/85",
                )
              }
            >
              {text}
            </NavLink>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-4">
          <Button aria-label="Notifications" title="Notifications" onClick={() => notify("You are up to date. New updates also arrive by email.")} className="relative text-white/60 hover:text-white"><Bell size={18} /><span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-danger" /></Button>
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">
              {user.split(" ").map((p) => p[0]).join("")}
            </div>
            <div>
              <Text className="text-sm font-semibold text-white">{user}</Text>
              <Text className="text-xs text-white/45">{org}</Text>
            </div>
          </div>
          <Button onClick={() => go("/portal")} className="text-white/50 hover:text-white" title="Back to all apps"><LogOut size={17} /></Button>
        </div>
      </header>
      <main className="min-h-0 flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  )
}

export function PortalPage({ title, sub, right, children }: { title: string; sub?: string; right?: ReactNode; children: ReactNode }) {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-5 p-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <Text as="h1" className="text-2xl font-bold text-heading">{title}</Text>
          {sub && <Text className="mt-1 text-sm text-muted">{sub}</Text>}
        </div>
        {right && <div className="flex gap-2">{right}</div>}
      </div>
      {children}
    </div>
  )
}

/* ---------- Stepper for sign-up and request flows ---------- */
export function Stepper({ steps, at }: { steps: string[]; at: number }) {
  return (
    <div className="flex items-center gap-2">
      {steps.map((s, i) => (
        <div key={s} className="flex flex-1 items-center gap-2">
          <div
            className={cn(
              "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold",
              i < at ? "bg-success text-white" : i === at ? "bg-brand text-white" : "bg-neutral-bg text-muted",
            )}
          >
            {i < at ? "✓" : i + 1}
          </div>
          <Text className={cn("whitespace-nowrap text-xs font-semibold", i === at ? "text-heading" : "text-muted")}>{s}</Text>
          {i < steps.length - 1 && <div className={cn("h-px flex-1", i < at ? "bg-success" : "bg-border")} />}
        </div>
      ))}
    </div>
  )
}

export function UploadBox({ label, done, onDone, hint }: { label: string; done?: boolean; onDone?: () => void; hint?: string }) {
  return (
    <Button
      onClick={onDone}
      className={cn(
        "flex w-full items-center justify-between rounded-xl border-2 border-dashed px-4 py-4 text-left transition-colors",
        done ? "border-shade-a7f3d0 bg-shade-ecfdf5" : "border-border bg-white hover:border-brand",
      )}
    >
      <div>
        <Text className="text-sm font-semibold text-heading">{label}</Text>
        <Text className="mt-0.5 text-xs text-muted">{done ? "Uploaded · checked" : hint || "Tap to upload a photo or PDF"}</Text>
      </div>
      <span className={cn("rounded-lg px-3 py-1.5 text-xs font-bold", done ? "bg-success-bg text-success" : "bg-brand-light text-brand")}>
        {done ? "✓ Uploaded" : "Upload"}
      </span>
    </Button>
  )
}

/* ---------- Phone frame for mobile apps ---------- */
export function Phone({ children, tabs, tab, onTab, dark = false }: {
  children: ReactNode
  tabs?: { id: string; label: string; icon: typeof Bell }[]
  tab?: string
  onTab?: (id: string) => void
  dark?: boolean
}) {
  return (
    <div className="relative h-[780px] w-[370px] shrink-0 rounded-[48px] bg-sidebar p-3 shadow-2xl ring-1 ring-white/15">
      <div className={cn("relative flex h-full w-full flex-col overflow-hidden rounded-[38px]", dark ? "bg-sidebar" : "bg-canvas")}>
        <div className={cn("flex h-11 shrink-0 items-center justify-between px-7 text-xs font-semibold", dark ? "text-white" : "text-heading")}>
          <span>9:41</span>
          <div className="absolute left-1/2 top-2.5 h-6 w-24 -translate-x-1/2 rounded-full bg-sidebar" />
          <span>●●● 100%</span>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
        {tabs && (
          <div className="flex h-16 shrink-0 items-center justify-around border-t border-border bg-white pb-1">
            {tabs.map((t) => (
              <Button key={t.id} onClick={() => onTab?.(t.id)} className={cn("flex flex-col items-center gap-0.5 text-[10px] font-semibold", tab === t.id ? "text-brand" : "text-shade-9ca3af")}>
                <t.icon size={20} />
                {t.label}
              </Button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export function MHeader({ title, back, right, sub }: { title: string; back?: () => void; right?: ReactNode; sub?: string }) {
  return (
    <div className="flex items-center gap-2 bg-white px-4 pb-3 pt-1">
      {back && <Button onClick={back} className="-ml-1 rounded-lg p-1 text-heading"><ChevronLeft size={22} /></Button>}
      <div className="flex-1">
        <Text className="text-lg font-bold text-heading">{title}</Text>
        {sub && <Text className="text-xs text-muted">{sub}</Text>}
      </div>
      {right}
    </div>
  )
}

export function MCard({ children, className, onClick }: { children: ReactNode; className?: string; onClick?: () => void }) {
  return (
    <div onClick={onClick} className={cn("rounded-2xl bg-white p-4 preserve-2", onClick && "cursor-pointer", className)}>
      {children}
    </div>
  )
}

export function MBtn({ children, onClick, kind = "primary", className }: { children: ReactNode; onClick?: () => void; kind?: "primary" | "outline" | "danger" | "success"; className?: string }) {
  return (
    <Button
      onClick={onClick}
      className={cn(
        "flex h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold",
        kind === "primary" && "bg-brand text-white",
        kind === "outline" && "border border-border bg-white text-heading",
        kind === "danger" && "bg-danger text-white",
        kind === "success" && "bg-shade-059669 text-white",
        className,
      )}
    >
      {children}
    </Button>
  )
}

export function MiniMap({ problem = false, progress = 0.6, h = 180 }: { problem?: boolean; progress?: number; h?: number }) {
  const x = 30 + progress * 240
  const y = 140 - progress * 115
  return (
    <svg viewBox="0 0 300 170" style={{ height: h }} className="block w-full bg-shade-f0f4ff">
      <path d="M0 40 H300 M0 95 H300 M0 150 H300 M60 0 V170 M150 0 V170 M240 0 V170" stroke="#E4E8F4" strokeWidth="1" />
      <path d="M30 140 C 90 120, 120 60, 180 70 S 260 40, 275 25" fill="none" stroke="#C7D7FD" strokeWidth="6" strokeLinecap="round" />
      <circle cx="30" cy="140" r="7" fill="#0B1020" />
      <circle cx="275" cy="25" r="7" fill="#2E9E5B" />
      <circle cx={x} cy={y} r="10" fill={problem ? "#D64545" : "#315BEA"} stroke="#fff" strokeWidth="3" />
    </svg>
  )
}
