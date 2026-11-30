import ReportsView from "@/components/common/Reports/ReportsView"
import useReportsData from "@/hooks/useReportsData"
export default function Reports() {
  const data = useReportsData()
  return <ReportsView data={data} />
}
