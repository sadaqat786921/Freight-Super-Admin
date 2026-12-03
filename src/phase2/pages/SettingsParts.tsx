import { useState } from "react"
import { OctagonX, Play, ShieldCheck, CreditCard, Calculator, MapPin, Phone, Languages } from "lucide-react"
import Text from "@/components/ui/Text"
import { AIBox, Bar, Btn, DataTable, Modal, Row, Status, Td, Toggle, TwoLine, useToast } from "@/phase2/ui"
import cn from "@/utils/cn"

function Head({ title, sub, right }: { title: string; sub: string; right?: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <Text className="text-xl font-bold text-heading">{title}</Text>
        <Text className="mt-1 text-sm text-muted">{sub}</Text>
      </div>
      {right}
    </div>
  )
}

/* ---------------- AI Settings ---------------- */
const aiJobs = [
  { job: "Carrier matching", model: "Matching model v3", version: "v3.2", accuracy: 91, cost: "€0.04", status: "Live", level: "Suggest only" },
  { job: "Arrival time (ETA)", model: "ETA model", version: "v2.0", accuracy: 88, cost: "€0.01", status: "Live", level: "Automatic" },
  { job: "Goods category & documents", model: "Document reader", version: "v1.4", accuracy: 94, cost: "€0.06", status: "Live", level: "Suggest only" },
  { job: "Phone calls", model: "Voice agent", version: "v1.1", accuracy: 86, cost: "€0.22", status: "Live", level: "Hand over if unsure" },
  { job: "Translation", model: "Translation", version: "v2.3", accuracy: 97, cost: "€0.003", status: "Live", level: "Automatic" },
  { job: "Customer answers", model: "Support assistant", version: "v1.6 draft", accuracy: 89, cost: "€0.02", status: "Draft", level: "Hand over if unsure" },
]

export function AISettings() {
  const [test, setTest] = useState<string | null>(null)
  const [ran, setRan] = useState(false)
  const [instr, setInstr] = useState("Answer in the customer's language. Never promise a price or a new time. If unsure, hand over to Support.")
  const [jobs, setJobs] = useState(aiJobs)
  const [toast, show] = useToast()
  return (
    <div className="flex flex-col gap-5">
      <Head title="AI Settings" sub="Which AI does each job, how much it may do on its own, and what it costs. Owned by the AI Admin." />
      <div className="grid grid-cols-3 gap-4">
        {[["AI cost this month", "€612", "Limit €1,500"], ["Cost per delivery", "€0.38", "-6% vs last month"], ["Answers corrected by people", "4.1%", "Target under 5%"]].map(([k, v, s]) => (
          <div key={k} className="rounded-2xl border border-border bg-white p-5">
            <Text className="text-sm font-medium text-muted">{k}</Text>
            <Text className="mt-2 text-3xl font-bold text-heading">{v}</Text>
            <Text className="mt-1 text-xs font-semibold text-muted">{s}</Text>
          </div>
        ))}
      </div>
      <DataTable head={["AI job", "Version", "Accuracy", "Cost each", "How much it may do", "Status", ""]}>
        {jobs.map((a) => (
          <Row key={a.job}>
            <Td><TwoLine top={a.job} bottom={a.model} /></Td>
            <Td>{a.version}</Td>
            <Td><div className="flex w-24 items-center gap-2"><Bar value={a.accuracy} /><b className="text-xs">{a.accuracy}%</b></div></Td>
            <Td>{a.cost}</Td>
            <Td>
              <select defaultValue={a.level} onChange={(e) => show(`${a.job}: now “${e.target.value}”. Saved in the Audit Log.`)} className="h-8 rounded-lg border border-border bg-white px-2 text-xs font-semibold text-body">
                <option>Suggest only</option><option>Hand over if unsure</option><option>Automatic</option>
              </select>
            </Td>
            <Td><Status value={a.status} /></Td>
            <Td>{a.status === "Draft" ? <Btn kind="soft" icon={<Play size={13} />} onClick={() => { setRan(false); setTest(a.job) }}>Edit & Test</Btn> : <span className="flex gap-1.5 whitespace-nowrap"><Btn kind="soft" onClick={() => { setJobs(jobs.map((j) => (j.job === a.job ? { ...j, status: "Draft", version: `${j.version.split(" ")[0]} + draft` } : j))); show(`Draft created for ${a.job}. The live version keeps running.`) }}>New Draft</Btn><Btn kind="outline" onClick={() => show(`${a.job} rolled back to the previous version. Saved in History.`)}>Roll Back</Btn></span>}</Td>
          </Row>
        ))}
      </DataTable>
      <AIBox title="Safety rules (always on)">The AI never sets prices, never picks a carrier against your rules, never closes a serious problem, never gives large refunds, never turns on an unchecked carrier, never changes a signed contract and never deletes records.</AIBox>
      {test && (
        <Modal title={`Draft: ${test}`} sub="Edit the instructions, then test against 200 saved real examples before going live" width={600} onClose={() => setTest(null)}
          footer={!ran
            ? <><Btn kind="outline" onClick={() => setTest(null)}>Close</Btn><Btn icon={<Play size={13} />} onClick={() => setRan(true)}>Run Test</Btn></>
            : <><Btn kind="outline" onClick={() => { setTest(null); show("Current version kept. The draft stays saved.") }}>Not Yet — Keep Current</Btn><Btn kind="success" onClick={() => { setJobs(jobs.map((j) => (j.job === test ? { ...j, status: "Live", version: "v" + (parseFloat((j.version.match(/[0-9.]+/) || ["1.0"])[0]) + 0.1).toFixed(1), accuracy: Math.min(99, j.accuracy + 3) } : j))); setTest(null); show(`${test}: new version released. The old version is kept for one-click rollback. Saved in the Audit Log.`) }}>Approve Release</Btn></>}>
          <div className="flex flex-col gap-3">
            <label className="text-xs font-semibold uppercase tracking-wide text-muted">Instructions (draft — the live version keeps running)</label>
            <textarea value={instr} onChange={(e) => { setInstr(e.target.value); setRan(false) }} className="h-24 w-full rounded-lg border border-border p-3 text-sm outline-none focus:border-brand" />
            {ran ? (
              <>
                {[["Correct answers", 89, 92], ["Handed to a person when unsure", 96, 97], ["Cost per answer (cents)", 2.4, 2.1]].map(([k, x, y]) => (
                  <div key={k as string} className="flex items-center justify-between rounded-xl border border-border px-4 py-3">
                    <Text className="text-sm font-semibold text-heading">{k}</Text>
                    <Text className="text-sm text-muted">Now {x} → Draft <b className="text-success">{y}</b></Text>
                  </div>
                ))}
                <Text className="text-xs text-muted">The draft is better and safe on every measure. 3 wrong answers found — all handed over to a person correctly.</Text>
              </>
            ) : (
              <Text className="text-xs text-muted">Press Run Test to compare the draft with the current version.</Text>
            )}
          </div>
        </Modal>
      )}
      {toast}
    </div>
  )
}

/* ---------------- Automations ---------------- */
const rules = [
  { name: "Log the driver out when the trip is delivered", when: "Photo and signature uploaded", action: "End the driver's access and close the van login", approval: false, on: true, runs: 61 },
  { name: "Remind carrier to invite a driver", when: "Van booked, no driver 3 h before pickup", action: "Push + email to the carrier, then alert the dispatcher", approval: false, on: true, runs: 12 },
  { name: "Remind driver if trip not started", when: "15 min after pickup time", action: "Push + SMS to driver, then alert carrier", approval: false, on: true, runs: 42 },
  { name: "Tell customer about a delay", when: "Arrival slips more than 20 min", action: "AI writes the message — a person approves", approval: true, on: true, runs: 17 },
  { name: "Offer to next carrier", when: "No answer to an offer in 60 min", action: "AI prepares the next offer — dispatcher approves", approval: true, on: true, runs: 9 },
  { name: "Ask for missing documents", when: "AI finds a missing or expired document", action: "Message the customer in the app", approval: false, on: true, runs: 23 },
  { name: "Insurance expiry reminder", when: "30 and 7 days before expiry", action: "Email the carrier owner", approval: false, on: true, runs: 4 },
  { name: "Invoice overdue reminder", when: "3 days after due date", action: "Email the customer finance contact", approval: false, on: false, runs: 0 },
]

export function Automations() {
  const [list, setList] = useState(rules)
  const [stopped, setStopped] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const [toast, show] = useToast()
  return (
    <div className="flex flex-col gap-5">
      <Head
        title="Automations"
        sub="Routine actions that run by themselves. Choose which need a person to approve. Owned by the Operations Manager."
        right={stopped
          ? <Btn kind="success" icon={<Play size={14} />} onClick={() => { setStopped(false); show("Automations running again") }}>Restart Automations</Btn>
          : <Btn kind="danger" icon={<OctagonX size={15} />} onClick={() => setConfirm(true)}>Emergency Stop</Btn>}
      />
      {stopped && (
        <div className="flex items-center gap-3 rounded-xl border border-shade-fecaca bg-danger-bg px-4 py-3 text-sm font-semibold text-danger">
          <OctagonX size={18} /> Emergency stop is on. Every automatic action is paused. People handle everything until you restart.
        </div>
      )}
      <div className={cn("flex flex-col gap-3", stopped && "pointer-events-none opacity-50")}>
        {list.map((r, i) => (
          <div key={r.name} className="flex items-center gap-5 rounded-2xl border border-border bg-white p-5">
            <Toggle on={r.on} onChange={(v) => setList(list.map((x, j) => (j === i ? { ...x, on: v } : x)))} />
            <div className="flex-1">
              <Text className="text-sm font-bold text-heading">{r.name}</Text>
              <Text className="mt-0.5 text-xs text-muted">When: {r.when} · Then: {r.action}</Text>
            </div>
            <label className="flex items-center gap-2 text-xs font-semibold text-body">
              <Toggle on={r.approval} onChange={(v) => setList(list.map((x, j) => (j === i ? { ...x, approval: v } : x)))} /> Needs approval
            </label>
            <Text className="w-28 text-right text-xs text-muted">{r.runs} runs this week</Text>
          </div>
        ))}
      </div>
      {confirm && (
        <Modal title="Stop all automations?" sub="Every automatic action pauses straight away." onClose={() => setConfirm(false)}
          footer={<><Btn kind="outline" onClick={() => setConfirm(false)}>Cancel</Btn><Btn kind="danger" onClick={() => { setStopped(true); setConfirm(false); show("Emergency stop on. Saved in the Audit Log.") }}>Stop Everything</Btn></>}>
          <Text className="text-sm text-body">Reminders, customer updates and next-carrier offers will stop. Dispatchers and Support must handle these by hand until you restart. This is saved in the Audit Log with your name.</Text>
        </Modal>
      )}
      {toast}
    </div>
  )
}

/* ---------------- Phase 2 integrations ---------------- */
const tools = [
  { name: "ID-check tool (KYC / KYB)", icon: ShieldCheck, desc: "Checks customer and carrier companies and their owners", status: "Not chosen", note: "Choose the provider together with the client" },
  { name: "Payment provider", icon: CreditCard, desc: "Customer card payments and carrier payouts", status: "Connected", note: "Last payout 28 Nov" },
  { name: "Accounting software", icon: Calculator, desc: "Exports invoices and payouts for the accountant", status: "Connected", note: "Last export 29 Nov" },
  { name: "GPS & maps", icon: MapPin, desc: "Live van location and arrival times", status: "Connected", note: "Updated every 60 s" },
  { name: "Phone line for AI calls", icon: Phone, desc: "Incoming and outgoing AI calls", status: "Connected", note: "+34 900 120 450" },
  { name: "Translation", icon: Languages, desc: "Transport Room messages and voice notes", status: "Connected", note: "11 languages" },
]

export function PhaseTwoIntegrations() {
  const [toast, show] = useToast()
  return (
    <div className="mt-8 flex flex-col gap-3">
      <Text className="text-[11px] font-bold uppercase tracking-wide text-muted">Delivery &amp; payment connections</Text>
      {tools.map((t) => (
        <div key={t.name} className="flex items-center gap-4 rounded-2xl border border-border bg-white p-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-light text-brand"><t.icon size={18} /></div>
          <div className="flex-1"><TwoLine top={t.name} bottom={`${t.desc} · ${t.note}`} /></div>
          {t.status === "Connected" ? <Status value="Healthy" /> : <Btn kind="soft" onClick={() => show("Provider list opened")}>Choose Provider</Btn>}
        </div>
      ))}
      {toast}
    </div>
  )
}
