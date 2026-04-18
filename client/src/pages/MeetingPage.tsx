import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import AgendaPanel from '../components/AgendaPanel'
import AlertPanel from '../components/AlertPanel'
import TranscriptPanel from '../components/TranscriptPanel'
import TimerPanel from '../components/TimerPanel'
import { advanceAgenda, endMeeting, sendTranscriptChunk } from '../lib/api'
import { createMeetingSocket } from '../lib/socket'
import { speakText } from '../lib/speech'

export default function MeetingPage() {
  const { meetingId = '' } = useParams()
  const navigate = useNavigate()
  const [alerts, setAlerts] = useState<string[]>([])
  const [transcript, setTranscript] = useState<{ speaker: string; text: string }[]>([])
  const [currentAgenda, setCurrentAgenda] = useState('Loading...')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [elapsed, setElapsed] = useState(0)
  const [inputSpeaker, setInputSpeaker] = useState('Speaker 1')
  const [inputText, setInputText] = useState('')
  const agenda = useMemo(() => JSON.parse(localStorage.getItem(`agenda:${meetingId}`) || '[]'), [meetingId])
  const wsRef = useRef<WebSocket | null>(null)

  useEffect(() => {
    const ws = createMeetingSocket(meetingId, (data) => {
      if (data.type === 'voice_alert') {
        setAlerts(prev => [data.message, ...prev].slice(0, 8))
        speakText(data.message)
        setCurrentAgenda(data.current_agenda)
      }
      if (data.type === 'transcript') {
        setTranscript(prev => [...prev, { speaker: data.speaker, text: data.text }])
        setCurrentAgenda(data.current_agenda)
        setElapsed(data.elapsed_current_minutes)
      }
    })
    wsRef.current = ws
    return () => ws.close()
  }, [meetingId])

  const handleSendChunk = async () => {
    if (!inputText.trim()) return
    await sendTranscriptChunk(meetingId, {
      speaker: inputSpeaker,
      text: inputText,
      timestamp: Date.now() / 1000,
    })
    setInputText('')
  }

  const handleAdvance = async () => {
    const result = await advanceAgenda(meetingId)
    setCurrentIndex(result.current_agenda_index)
  }

  const handleEnd = async () => {
    await endMeeting(meetingId)
    navigate(`/report/${meetingId}`)
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-6">
          <AgendaPanel agenda={agenda} currentIndex={currentIndex} />
          <TimerPanel currentAgenda={currentAgenda} elapsed={elapsed} />
          <AlertPanel alerts={alerts} />
        </div>

        <div className="lg:col-span-2 space-y-6">
          <TranscriptPanel transcript={transcript} />
          <div className="rounded-2xl border p-4 bg-white shadow-sm space-y-3">
            <h2 className="text-xl font-semibold">Simulate Meeting Speech</h2>
            <div className="flex gap-3">
              <input
                className="rounded-xl border p-3 w-48"
                value={inputSpeaker}
                onChange={(e) => setInputSpeaker(e.target.value)}
                placeholder="Speaker"
              />
              <input
                className="rounded-xl border p-3 flex-1"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type chunk spoken in meeting"
              />
              <button className="rounded-xl bg-black text-white px-5" onClick={handleSendChunk}>
                Send
              </button>
            </div>
            <div className="flex gap-3 pt-2">
              <button className="rounded-xl border px-4 py-2" onClick={handleAdvance}>Advance Agenda</button>
              <button className="rounded-xl bg-red-600 text-white px-4 py-2" onClick={handleEnd}>End Meeting</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}