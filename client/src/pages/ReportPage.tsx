import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import ReportCard from '../components/ReportCard'
import { getReport, postReportToSlack } from '../lib/api'

export default function ReportPage() {
  const { meetingId = '' } = useParams()
  const [report, setReport] = useState<any>(null)
  const [status, setStatus] = useState('')

  useEffect(() => {
    getReport(meetingId).then(setReport)
  }, [meetingId])

  const handleSlack = async () => {
    const result = await postReportToSlack(meetingId)
    setStatus(result.sent ? 'Sent to Slack' : `Not sent: ${result.reason || result.status}`)
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto space-y-4">
        <ReportCard report={report} />
        <button onClick={handleSlack} className="rounded-xl bg-black text-white px-5 py-3">Send to Slack</button>
        {status && <div className="text-sm text-gray-600">{status}</div>}
      </div>
    </div>
  )
}