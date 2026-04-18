export default function TimerPanel({ currentAgenda, elapsed }: { currentAgenda: string; elapsed: number }) {
  return (
    <div className="rounded-2xl border p-4 bg-white shadow-sm">
      <h2 className="text-xl font-semibold mb-2">Current Topic</h2>
      <div className="text-lg font-medium">{currentAgenda}</div>
      <div className="text-sm text-gray-600 mt-2">Elapsed on current topic: {elapsed.toFixed(2)} mins</div>
    </div>
  )
}