export default function ReportCard({ report }: { report: any }) {
  if (!report) return null
  return (
    <div className="rounded-2xl border p-6 bg-white shadow-sm space-y-4">
      <h1 className="text-2xl font-bold">Meeting Report</h1>
      <div>Efficiency Score: <span className="font-semibold">{report.efficiency_score}</span></div>
      <div>Agenda Adherence: <span className="font-semibold">{report.agenda_adherence}%</span></div>
      <div>Time Adherence: <span className="font-semibold">{report.time_adherence}%</span></div>
      <div>Decisions: <span className="font-semibold">{report.decisions}</span></div>
      <div>Actions: <span className="font-semibold">{report.actions}</span></div>
      <div>
        <div className="font-semibold mb-2">Suggestions</div>
        <ul className="list-disc ml-6 text-sm space-y-1">
          {report.suggestions?.map((s: string, idx: number) => <li key={idx}>{s}</li>)}
        </ul>
      </div>
    </div>
  )
}