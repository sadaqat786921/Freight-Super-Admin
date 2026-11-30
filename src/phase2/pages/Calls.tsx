import { useState } from "react"
import { useNavigate } from "react-router"
import { PhoneIncoming, PhoneOutgoing, Play } from "lucide-react"
import Text from "@/components/ui/Text"
import { AIBox, Btn, DataTable, Initials, KV, Modal, Page, PageHead, Row, Stat, Status, Td, TwoLine } from "@/phase2/ui"
import { calls } from "@/phase2/data"

export default function Calls() {
  const go = useNavigate()
  const [open, setOpen] = useState<(typeof calls)[number] | null>(null)
  return (
    <Page>
      <PageHead title="Calls" sub="Every phone call made or answered by the AI — recorded, written down and summarised. Unclear calls go to a person." />
      <div className="grid grid-cols-4 gap-4">
        <Stat label="Calls today" value="38" sub="31 answered by the AI" subColor="var(--color-success)" />
        <Stat label="Sent to a person" value="5" sub="Address or price changes" subColor="var(--color-shade-d97706)" />
        <Stat label="No answer" value="2" sub="Escalated to dispatch" subColor="var(--color-danger)" />
        <Stat label="Average length" value="1:36" sub="minutes" />
      </div>
      <DataTable head={["Who", "Direction", "Topic", "Delivery", "Language", "Length", "Outcome", "Time"]}>
        {calls.map((c) => (
          <Row key={c.id} onClick={() => setOpen(c)}>
            <Td><div className="flex items-center gap-3"><Initials name={c.who} square={false} size={32} /><TwoLine top={c.who} bottom={c.org} /></div></Td>
            <Td><span className="inline-flex items-center gap-1.5">{c.dir === "Incoming" ? <PhoneIncoming size={14} className="text-success" /> : <PhoneOutgoing size={14} className="text-brand" />}{c.dir}</span></Td>
            <Td className="font-semibold text-heading">{c.topic}</Td>
            <Td>{c.delivery}</Td>
            <Td>{c.lang}</Td>
            <Td>{c.length}</Td>
            <Td><Status value={c.outcome === "Answered by AI" ? "Resolved" : c.outcome === "No answer" ? "Failed" : "Escalated"} dot={false} /> <span className="ml-1 text-xs text-muted">{c.outcome}</span></Td>
            <Td>{c.time}</Td>
          </Row>
        ))}
      </DataTable>
      {open && (
        <Modal title={open.topic} sub={`${open.who} · ${open.org} · ${open.time}`} width={560} onClose={() => setOpen(null)}
          footer={<><Btn kind="outline" onClick={() => go("/deliveries")}>Open Delivery</Btn><Btn onClick={() => setOpen(null)}>Close</Btn></>}>
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 rounded-xl bg-surface p-3">
              <Btn kind="soft" icon={<Play size={14} />}>Play</Btn>
              <div className="h-1.5 flex-1 rounded-full bg-shade-c7d7fd" />
              <Text className="text-xs text-muted">{open.length}</Text>
            </div>
            <AIBox title="Call summary">{open.summary}</AIBox>
            <KV cols={3} items={[["Direction", open.dir], ["Language", open.lang], ["Outcome", open.outcome]]} />
            <div className="rounded-xl border border-border p-4 text-sm leading-relaxed text-body">
              <Text className="mb-2 text-[11px] font-bold uppercase tracking-wide text-muted">Written transcript</Text>
              <p><b>AI:</b> Hello, this is EXTRIA. How can I help?</p>
              <p><b>{open.who.split(" ")[0]}:</b> {open.topic}</p>
              <p><b>AI:</b> {open.summary}</p>
            </div>
          </div>
        </Modal>
      )}
    </Page>
  )
}
