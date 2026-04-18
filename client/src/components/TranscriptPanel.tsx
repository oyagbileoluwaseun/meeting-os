export default function TranscriptPanel({ transcript }: { transcript: { speaker: string; text: string }[] }) {
  return (
    <div className="rounded-2xl border p-4 bg-white shadow-sm">
      <h2 className="text-xl font-semibold mb-3">Live Transcript</h2>
      <div className="space-y-2 max-h-[400px] overflow-auto">
        {transcript.map((chunk, idx) => (
          <div key={idx} className="text-sm">
            <span className="font-semibold">{chunk.speaker}: </span>
            <span>{chunk.text}</span>
          </div>
        ))}
      </div>
    </div>
  )
}