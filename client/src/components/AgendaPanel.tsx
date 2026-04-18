export default function AgendaPanel({ agenda, currentIndex }: { agenda: any[]; currentIndex: number }) {
  return (
    <div className="rounded-2xl border p-4 bg-white shadow-sm">
      <h2 className="text-xl font-semibold mb-3">Agenda</h2>
      <div className="space-y-2">
        {agenda.map((item, idx) => (
          <div
            key={idx}
            className={`rounded-xl p-3 border ${idx === currentIndex ? 'border-black bg-gray-50' : 'border-gray-200'}`}
          >
            <div className="font-medium">{item.title}</div>
            <div className="text-sm text-gray-600">{item.duration_minutes} mins</div>
          </div>
        ))}
      </div>
    </div>
  )
}