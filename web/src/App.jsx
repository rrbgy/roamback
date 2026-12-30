import { useState } from 'react'
import ReportForm from './ReportForm.jsx'
import ReportCard from './ReportCard.jsx'
import { db } from './supabase.js'
import SharedReport from './SharedReport.jsx'

function App() {
  const saved = JSON.parse(localStorage.getItem('report'))
  const empty = { status: 'LOST', name: '', description: '', lastSeen: '', phone: '' }

  const [form, setForm] = useState(saved || empty)
  const [report, setReport] = useState(saved)

  const [reportId, setReportId] = useState(localStorage.getItem('reportId'))
  const id = new URLSearchParams(window.location.search).get('id')
  const link = window.location.origin + window.location.pathname + '?id=' + reportId

  async function save() {
    if (form.name.trim() === '' || form.lastSeen.trim() === '' || form.phone.trim() === '') {
      alert('Please fill in cat name, last seen and phone.')
      return
    }
    localStorage.setItem('report', JSON.stringify(form))
    setReport(form)

    const result = await db.from('reports').insert({
      status: form.status,
      name: form.name,
      description: form.description,
      last_seen: form.lastSeen,
      phone: form.phone
    }).select().single()

    if (result.error) {
      alert('Could not create link: ' + result.error.message)
      return
    }

    const code = crypto.randomUUID()
    const codeResult = await db.from('report_codes').insert({ report_id: result.data.id, code: code })
    if (!codeResult.error) {
      localStorage.setItem('reportId', result.data.id)
      localStorage.setItem('ownerCode', code)
      setReportId(result.data.id)
    }
  }

  async function updateStatus() {
    const result = await db.rpc('change_status', {
      target_id: reportId,
      owner_code: localStorage.getItem('ownerCode'),
      new_status: form.status
    })
    if (result.error || result.data !== true) {
      alert('Could not update the status.')
      return
    }
    alert('Status updated on your link.')
  }

  if (id) {
    return <SharedReport id={id} />
  }

  return (
    <div>
      <h1>roamback</h1>
      <ReportForm form={form} setForm={setForm} onSave={save} />
      {reportId && (
        <div>
          <p><button onClick={updateStatus}>Update status on my link</button></p>
          <p><a href={link}>{link}</a></p>
        </div>
      )}
      <hr />
      {report && <ReportCard report={report} />}
    </div>
  )
}

export default App