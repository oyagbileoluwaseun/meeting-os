export default function AlertPanel({ alerts }: { alerts: string[] }) {
  return (
    <div className="rounded-2xl border p-4 bg-white shadow-sm">
      <h2 className="text-xl font-semibold mb-3">AI Moderator Alerts</h2>
      <div className="space-y-2">
        {alerts.length === 0 && <div className="text-sm text-gray-500">No alerts yet.</div>}
        {alerts.map((alert, idx) => (
          <div key={idx} className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-sm">
            {alert}
          </div>
        ))}
      </div>
    </div>
  )
}