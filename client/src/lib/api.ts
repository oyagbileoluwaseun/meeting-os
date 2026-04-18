const API_BASE = 'http://localhost:8000'

export async function startMeeting(payload: any) {
  const res = await fetch(`${API_BASE}/meeting/start`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  return res.json()
}

export async function sendTranscriptChunk(meetingId: string, payload: any) {
  const res = await fetch(`${API_BASE}/meeting/${meetingId}/transcript-chunk`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  return res.json()
}

export async function advanceAgenda(meetingId: string) {
  const res = await fetch(`${API_BASE}/meeting/${meetingId}/advance-agenda`, { method: 'POST' })
  return res.json()
}

export async function endMeeting(meetingId: string) {
  const res = await fetch(`${API_BASE}/meeting/${meetingId}/end`, { method: 'POST' })
  return res.json()
}

export async function getReport(meetingId: string) {
  const res = await fetch(`${API_BASE}/report/${meetingId}`)
  return res.json()
}

export async function postReportToSlack(meetingId: string) {
  const res = await fetch(`${API_BASE}/report/${meetingId}/slack`, { method: 'POST' })
  return res.json()
}