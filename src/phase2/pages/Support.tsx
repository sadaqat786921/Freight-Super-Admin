import { useState } from "react"
import { useNavigate } from "react-router"
import { Send, Users, ArrowUpRight, CheckCircle2 } from "lucide-react"
import Text from "@/components/ui/Text"
import Button from "@/components/ui/Button"
import { AIBox, Btn, Chips, Initials, Page, PageHead, Status, useToast } from "@/phase2/ui"
import { tickets as seed } from "@/phase2/data"
import cn from "@/utils/cn"

const filters = ["Open", "Resolved", "All"] as const

export default function Support() {
  const go = useNavigate()
  const [list, setList] = useState(seed)
  const [f, setF] = useState<(typeof filters)[number]>("Open")
  const [sel, setSel] = useState(seed[0].id)
  const [reply, setReply] = useState("")
  const [toast, show] = useToast()
  const visible = list.filter((t) => f === "All" || t.status === f)
  const t = list.find((x) => x.id === sel) || list[0]
  const close = () => { setList(list.map((x) => (x.id === t.id ? { ...x, status: "Resolved" } : x))); show("Ticket closed. The customer is asked to rate the help.") }
  return (
    <Page>
      <PageHead title="Support" sub="Questions from customers and carriers that the AI handed over to a person, with an AI summary." />
      <Chips options={filters} value={f} onChange={setF} counts={{ Open: list.filter((x) => x.status === "Open").length, Resolved: list.filter((x) => x.status === "Resolved").length, All: list.length }} />
      <div className="grid grid-cols-5 gap-5">
        <div className="col-span-2 flex flex-col gap-2">
          {visible.map((x) => (
            <Button key={x.id} onClick={() => setSel(x.id)} className={cn("flex flex-col gap-2 rounded-2xl border bg-white p-4 text-left preserve-2", sel === x.id ? "border-brand" : "border-transparent")}>
              <div className="flex items-center justify-between">
                <Text className="text-xs font-semibold text-muted">{x.type} · {x.org}</Text>
                <Status value={x.priority} />
              </div>
              <Text className="text-sm font-bold text-heading">{x.subject}</Text>
              <Text className="text-xs text-muted">{x.from} · waiting {x.waiting}</Text>
            </Button>
          ))}
        </div>
        <div className="col-span-3 flex flex-col rounded-2xl bg-white preserve-2">
          <div className="flex items-start justify-between border-b border-neutral-bg p-5">
            <div className="flex items-center gap-3">
              <Initials name={t.from} square={false} size={40} />
              <div>
                <Text className="font-bold text-heading">{t.subject}</Text>
                <Text className="text-xs text-muted">{t.from} · {t.org} · {t.delivery !== "—" ? t.delivery : "No delivery"}</Text>
              </div>
            </div>
            <Status value={t.status} />
          </div>
          <div className="flex flex-1 flex-col gap-4 p-5">
            <AIBox title="What happened so far">{t.ai}</AIBox>
            <div className="flex gap-3">
              <Initials name={t.from} square={false} size={30} />
              <div className="rounded-2xl bg-neutral-bg px-4 py-2.5 text-sm text-body">{t.subject}. Can someone help please?</div>
            </div>
            {t.delivery !== "—" && <Btn kind="ghost" className="w-fit px-0" icon={<ArrowUpRight size={14} />} onClick={() => go("/deliveries")}>Open {t.delivery} and its Transport Room</Btn>}
          </div>
          {t.status === "Open" && (
            <div className="border-t border-neutral-bg p-4">
              <textarea value={reply} onChange={(e) => setReply(e.target.value)} placeholder={`Reply to ${t.from.split(" ")[0]} — it is translated automatically...`} className="h-20 w-full rounded-xl border border-border p-3 text-sm outline-none focus:border-brand" />
              <div className="mt-3 flex items-center justify-between">
                <div className="flex gap-2">
                  <Btn kind="outline" icon={<Users size={14} />} onClick={() => show("Dispatcher and Finance added to the ticket")}>Ask a Colleague</Btn>
                  <Btn kind="outline" onClick={() => show("Escalated to the Operations Manager")}>Escalate</Btn>
                </div>
                <div className="flex gap-2">
                  <Btn kind="outline" icon={<CheckCircle2 size={14} />} onClick={close}>Close Ticket</Btn>
                  <Btn icon={<Send size={14} />} onClick={() => { setReply(""); show("Reply sent in the app chat and by email") }}>Send Reply</Btn>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      {toast}
    </Page>
  )
}
