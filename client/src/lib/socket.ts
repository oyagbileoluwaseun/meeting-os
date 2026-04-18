export function createMeetingSocket(meetingId: string, onMessage: (data: any) => void) {
  const ws = new WebSocket(`ws://localhost:8000/meeting/ws/${meetingId}`)
  ws.onopen = () => ws.send('connected')
  ws.onmessage = (event) => {
    const data = JSON.parse(event.data)
    onMessage(data)
  }
  return ws
}