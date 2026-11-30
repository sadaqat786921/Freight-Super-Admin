import { useNavigate } from "react-router"
import { AlertTriangle, Truck, ShieldCheck, LifeBuoy, Wallet, ArrowRight } from "lucide-react"
import Text from "@/components/ui/Text"
import Button from "@/components/ui/Button"
import { AIBox, Page, PageHead, Panel, Stat, Status } from "@/phase2/ui"
import { attention, todayTiles } from "@/phase2/data"

const icons: Record<string, typeof Truck> = {
  Alert: AlertTriangle,
  Delivery: Truck,
  Verification: ShieldCheck,
  Support: LifeBuoy,
  Payment: Wallet,
}

export default function Today() {
  const go = useNavigate()
  const date = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })
  return (
    <Page>
      <PageHead title="Today" sub={`${date} · What needs your attention right now`} />
      <AIBox title="Morning summary">
        14 deliveries are on the road and 12 are on time. <b>One van has stopped near Narbonne</b> with chilled
        strawberries — please check the alert first. Three requests are waiting for a carrier, and two verifications
        need a person to review. Two carrier payouts (€2,450) are ready to approve.
      </AIBox>
      <div className="grid grid-cols-4 gap-4">
        {todayTiles.map((t) => (
          <Stat key={t.label} label={t.label} value={t.value} sub={t.sub} subColor={t.color} onClick={() => go(t.go)} />
        ))}
      </div>
      <Panel title="Needs attention" right={<Text className="text-xs font-semibold text-muted">Sorted by urgency</Text>}>
        <div className="flex flex-col">
          {attention.map((a, i) => {
            const Icon = icons[a.kind]
            return (
              <Button
                key={i}
                onClick={() => go(a.go)}
                className="group flex items-center gap-4 border-b border-neutral-bg py-3.5 text-left last:border-0 hover:bg-shade-f8faff"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-light text-brand">
                  <Icon size={17} />
                </div>
                <div className="min-w-0 flex-1">
                  <Text className="truncate text-sm font-semibold text-heading">{a.text}</Text>
                  <Text className="mt-0.5 text-xs text-muted">
                    {a.kind} · {a.meta}
                  </Text>
                </div>
                <Status value={a.level} />
                <span className="flex items-center gap-1 text-xs font-bold text-brand opacity-0 transition-opacity group-hover:opacity-100">
                  Open <ArrowRight size={13} />
                </span>
              </Button>
            )
          })}
        </div>
      </Panel>
    </Page>
  )
}
