import { useState } from "react"
import { CheckCircle2, Download, XCircle, RefreshCw } from "lucide-react"
import Text from "@/components/ui/Text"
import Tabs from "@/components/ui/Tabs"
import TabsList from "@/components/ui/TabsList"
import TabsTrigger from "@/components/ui/TabsTrigger"
import { AIBox, Btn, DataTable, KV, Modal, Page, PageHead, Panel, Row, Stat, Status, Td, TwoLine, useToast } from "@/phase2/ui"
import { bonuses as bonusSeed, invoices, payouts as seed } from "@/phase2/data"

type Payout = (typeof seed)[number]

export default function Payments() {
  const [tab, setTab] = useState("payouts")
  const [list, setList] = useState(seed)
  const [bonuses, setBonuses] = useState(bonusSeed)
  const [open, setOpen] = useState<Payout | null>(null)
  const [toast, show] = useToast()
  const set = (id: string, status: string, reason?: string) => setList(list.map((p) => (p.id === id ? { ...p, status, reason } : p)))
  const ready = list.filter((p) => p.status === "Ready to Approve")
  const hold = list.filter((p) => p.status === "On Hold" || p.status === "Failed")
  return (
    <Page>
      <PageHead title="Payments" sub="Carrier payouts, invoices and Branding Partner bonuses. Every approval is saved in History." right={<Btn kind="outline" icon={<Download size={14} />} onClick={() => show("Export ready: payments_nov_2026.xlsx")}>Export</Btn>} />
      <div className="grid grid-cols-4 gap-4">
        <Stat label="Ready to approve" value={ready.length} sub="€2,450 in total" subColor="var(--color-brand)" onClick={() => setTab("payouts")} />
        <Stat label="On hold / failed" value={hold.length} sub="Need action" subColor="var(--color-danger)" onClick={() => setTab("hold")} />
        <Stat label="Overdue customer invoices" value={invoices.filter((i) => i.status === "Overdue").length} sub="€12,410" subColor="var(--color-danger)" onClick={() => setTab("invoices")} />
        <Stat label="Paid this month" value="€48.2k" sub="62 payouts" subColor="var(--color-success)" />
      </div>
      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="payouts">Carrier Payouts</TabsTrigger>
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
          <TabsTrigger value="bonus">Partner Bonuses</TabsTrigger>
          <TabsTrigger value="hold">On Hold ({hold.length})</TabsTrigger>
          <TabsTrigger value="check">Check & Export</TabsTrigger>
        </TabsList>
      </Tabs>

      {tab === "payouts" && (
        <DataTable head={["Carrier", "Delivery", "Amount", "Proof of delivery", "Carrier invoice", "Status", ""]}>
          {list.map((p) => (
            <Row key={p.id} onClick={() => setOpen(p)}>
              <Td><TwoLine top={p.carrier} bottom={p.date} /></Td>
              <Td><TwoLine top={p.delivery} bottom={p.customer} /></Td>
              <Td className="font-bold text-heading">{p.amount}</Td>
              <Td>{p.proof ? <span className="inline-flex items-center gap-1 text-success"><CheckCircle2 size={15} /> Complete</span> : <span className="inline-flex items-center gap-1 text-danger"><XCircle size={15} /> Missing</span>}</Td>
              <Td>{p.invoice ? <span className="inline-flex items-center gap-1 text-success"><CheckCircle2 size={15} /> Received</span> : "—"}</Td>
              <Td><Status value={p.status} /></Td>
              <Td>{p.status === "Ready to Approve" && <Btn onClick={() => setOpen(p)}>Review</Btn>}</Td>
            </Row>
          ))}
        </DataTable>
      )}

      {tab === "invoices" && (
        <DataTable head={["Invoice", "Customer / Carrier", "Type", "Amount", "Due", "Status", ""]}>
          {invoices.map((i) => (
            <Row key={i.id}>
              <Td className="font-bold text-heading">{i.no}</Td>
              <Td>{i.party}</Td>
              <Td>{i.kind}</Td>
              <Td className="font-semibold">{i.amount}</Td>
              <Td>{i.due}</Td>
              <Td><Status value={i.status} /></Td>
              <Td>{i.status === "Overdue" && <Btn kind="soft" onClick={() => show("Reminder sent to " + i.party)}>Send Reminder</Btn>}</Td>
            </Row>
          ))}
        </DataTable>
      )}

      {tab === "bonus" && (
        <>
          <AIBox title="How bonuses work">Carriers with EXTRIA branding on their vans earn €0.04 for every kilometre driven. Kilometres come from GPS, so nothing is typed by hand. Each carrier gets a monthly statement.</AIBox>
          <DataTable head={["Carrier", "Branded vans", "GPS kilometres", "Rate", "Bonus", "Month", "Status", ""]}>
            {bonuses.map((b, i) => (
              <Row key={i}>
                <Td className="font-bold text-heading">{b.carrier}</Td>
                <Td>{b.vans}</Td>
                <Td>{b.km.toLocaleString()} km</Td>
                <Td>{b.rate}</Td>
                <Td className="font-bold text-heading">{b.bonus}</Td>
                <Td>{b.month}</Td>
                <Td><Status value={b.status} /></Td>
                <Td>{b.status === "Ready to Approve" && <Btn onClick={() => { setBonuses(bonuses.map((x, j) => (j === i ? { ...x, status: "Approved" } : x))); show("Bonus approved. Statement sent to " + b.carrier) }}>Approve</Btn>}</Td>
              </Row>
            ))}
          </DataTable>
        </>
      )}

      {tab === "hold" && (
        <div className="flex flex-col gap-3">
          {hold.length === 0 && <Panel><Text className="py-6 text-center text-sm text-muted">Nothing on hold.</Text></Panel>}
          {hold.map((p) => (
            <Panel key={p.id}>
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2"><Text className="font-bold text-heading">{p.carrier} · {p.amount}</Text><Status value={p.status} /></div>
                  <Text className="mt-1 text-sm text-muted">{p.delivery} · {p.customer}</Text>
                  <Text className="mt-2 text-sm font-semibold text-danger">{p.reason}</Text>
                </div>
                {p.status === "Failed" ? (
                  <Btn icon={<RefreshCw size={14} />} onClick={() => { set(p.id, "Paid"); show("Bank details updated by the carrier. Payment sent again.") }}>Retry Payment</Btn>
                ) : (
                  <>
                    <Btn kind="outline" onClick={() => show("Message sent to the carrier")}>Message Carrier</Btn>
                    <Btn onClick={() => { set(p.id, "Ready to Approve"); show("Released from hold") }}>Release</Btn>
                  </>
                )}
              </div>
            </Panel>
          ))}
        </div>
      )}

      {tab === "check" && (
        <div className="grid grid-cols-3 gap-5">
          <Panel title="Bank match — November" className="col-span-2">
            <div className="flex flex-col gap-4">
              {[["Payments matched with the bank", 58, 62], ["Customer payments received", 41, 44]].map(([k, a, b]) => (
                <div key={k as string}>
                  <div className="mb-1.5 flex justify-between text-sm"><span className="font-semibold text-heading">{k}</span><span className="text-muted">{a} of {b}</span></div>
                  <div className="h-2 overflow-hidden rounded-full bg-neutral-bg"><div className="h-full rounded-full bg-brand" style={{ width: `${((a as number) / (b as number)) * 100}%` }} /></div>
                </div>
              ))}
              <Text className="text-sm text-muted">4 payments not matched yet — usually bank transfers still on their way.</Text>
            </div>
          </Panel>
          <Panel title="Export for the accountant">
            <div className="flex flex-col gap-2">
              <Btn kind="outline" icon={<Download size={14} />} onClick={() => show("payouts_nov_2026.xlsx ready")}>Excel (.xlsx)</Btn>
              <Btn kind="outline" icon={<Download size={14} />} onClick={() => show("Sent to the accounting software")}>Send to accounting software</Btn>
            </div>
          </Panel>
        </div>
      )}

      {open && (
        <Modal title={`Payout · ${open.carrier}`} sub={`${open.delivery} · ${open.customer}`} onClose={() => setOpen(null)}
          footer={open.status === "Ready to Approve" ? (
            <>
              <Btn kind="danger" onClick={() => { set(open.id, "On Hold", "Put on hold by Finance — reason sent to the carrier"); setOpen(null); show("Payout put on hold. The carrier sees the reason.") }}>Put On Hold</Btn>
              <Btn kind="success" onClick={() => { set(open.id, "Paid"); setOpen(null); show("Approved. The payment provider is sending the money.") }}>Approve {open.amount}</Btn>
            </>
          ) : <Btn onClick={() => setOpen(null)}>Close</Btn>}>
          <div className="flex flex-col gap-4">
            <KV cols={2} items={[["Amount", open.amount], ["Status", <Status value={open.status} />], ["Delivery", open.delivery], ["When", open.date]]} />
            <div className="flex flex-col gap-2">
              {[["Proof of delivery (photo + signature)", open.proof], ["Carrier invoice received", open.invoice], ["Amount matches the agreed price", true]].map(([k, ok]) => (
                <div key={k as string} className="flex items-center gap-3 rounded-xl border border-border px-4 py-3">
                  {ok ? <CheckCircle2 size={18} className="text-success" /> : <XCircle size={18} className="text-danger" />}
                  <Text className="text-sm font-semibold text-heading">{k}</Text>
                </div>
              ))}
            </div>
          </div>
        </Modal>
      )}
      {toast}
    </Page>
  )
}
