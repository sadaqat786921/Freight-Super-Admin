import { useState } from "react"
import { useNavigate } from "react-router"
import { AlertTriangle, Check, X } from "lucide-react"
import Text from "@/components/ui/Text"
import { AIBox, Btn, Chips, Page, PageHead, Stat, Status, useToast } from "@/phase2/ui"
import { alerts as seed } from "@/phase2/data"
import cn from "@/utils/cn"

const filters = ["Open", "Resolved", "All"] as const

export default function Alerts() {
  const go = useNavigate()
  const [list, setList] = useState(seed)
  const [f, setF] = useState<(typeof filters)[number]>("Open")
  const [toast, show] = useToast()
  const visible = list.filter((a) => f === "All" || a.status === f)
  const resolve = (id: string, msg: string) => {
    setList(list.map((a) => (a.id === id ? { ...a, status: "Resolved" } : a)))
    show(msg)
  }
  const deliveryId = (ref: string) => ({ "EX-24085": "d6", "EX-24081": "d1", "EX-24083": "d3", "EX-24086": "d7" } as Record<string, string>)[ref]
  return (
    <Page>
      <PageHead title="Alerts" sub="Delay warnings and problems spotted by the AI. Each alert shows the evidence and a suggested action — a person decides." />
      <div className="grid grid-cols-3 gap-4">
        <Stat label="High priority" value={list.filter((a) => a.level === "High" && a.status === "Open").length} sub="Act within 30 minutes" subColor="var(--color-danger)" />
        <Stat label="Open alerts" value={list.filter((a) => a.status === "Open").length} sub="Across all deliveries" subColor="var(--color-shade-d97706)" />
        <Stat label="Resolved today" value={list.filter((a) => a.status === "Resolved").length + 6} sub="Avg. 11 min to resolve" subColor="var(--color-success)" />
      </div>
      <Chips options={filters} value={f} onChange={setF} />
      <div className="flex flex-col gap-4">
        {visible.map((a) => (
          <div key={a.id} className={cn("rounded-2xl border bg-white p-5 preserve-2", a.level === "High" && a.status === "Open" ? "border-shade-fecaca" : "border-transparent")}>
            <div className="flex items-start gap-4">
              <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl", a.level === "High" ? "bg-danger-bg text-danger" : a.level === "Medium" ? "bg-warning-bg text-shade-d97706" : "bg-neutral-bg text-muted")}>
                <AlertTriangle size={18} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <Text className="font-bold text-heading">{a.title}</Text>
                  <Status value={a.level} />
                  {a.status === "Resolved" && <Status value="Resolved" />}
                </div>
                <Text className="mt-0.5 text-xs text-muted">{a.delivery} · {a.customer} · {a.time}</Text>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-surface p-3">
                    <Text className="text-[11px] font-bold uppercase tracking-wide text-muted">Evidence</Text>
                    <Text className="mt-1 text-sm text-body">{a.evidence}</Text>
                  </div>
                  <AIBox title="Suggested action">{a.suggestion}</AIBox>
                </div>
              </div>
            </div>
            {a.status === "Open" && (
              <div className="mt-4 flex justify-end gap-2 border-t border-neutral-bg pt-4">
                {deliveryId(a.delivery) && <Btn kind="outline" onClick={() => go(`/deliveries/${deliveryId(a.delivery)}`)}>Open Delivery</Btn>}
                <Btn kind="outline" icon={<X size={14} />} onClick={() => resolve(a.id, "Dismissed as a false alarm. The AI learns from this.")}>Dismiss</Btn>
                <Btn icon={<Check size={14} />} onClick={() => resolve(a.id, "Action approved and saved in History.")}>Approve Action</Btn>
              </div>
            )}
          </div>
        ))}
      </div>
      {toast}
    </Page>
  )
}
