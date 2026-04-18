import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { startMeeting } from '../lib/api'

export default function SetupPage() {
  const navigate = useNavigate()
  const [title, setTitle] = useState('Weekly Product Sync')
  const [agendaText, setAgendaText] = useState(
`Sprint Review|10|Review progress and blockers
Roadmap Planning|12|Decide roadmap priorities
Budget Review|8|Confirm spend decisions`
  )

  const handleStart = async () => {
    const agenda = agendaText
      .split('\n')
      .map(line => line.trim())
      .filter(Boolean)
      .map(line => {
        const [title, duration, expected_outcome] = line.split('|')
        return { title, duration_minutes: Number(duration), expected_outcome }
      })

    const result = await startMeeting({ title, agenda })
    localStorage.setItem(`agenda:${result.meeting_id}`, JSON.stringify(agenda))
    navigate(`/meeting/${result.meeting_id}`)
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto rounded-3xl bg-white p-6 shadow-sm border">
        <h1 className="text-3xl font-bold mb-4">MeetingOS Setup</h1>
        <div className="space-y-4">
          <input
            className="w-full rounded-xl border p-3"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Meeting title"
          />
          <textarea
            className="w-full min-h-[220px] rounded-xl border p-3"
            value={agendaText}
            onChange={(e) => setAgendaText(e.target.value)}
          />
          <div className="text-sm text-gray-500">Format: Topic|Minutes|Expected outcome</div>
          <button onClick={handleStart} className="rounded-xl bg-black text-white px-5 py-3">
            Start Meeting
          </button>
        </div>
      </div>
    </div>
  )
}