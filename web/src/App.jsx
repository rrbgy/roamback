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

  const [photo, setPhoto] = useState(localStorage.getItem('photo'))

  function handlePhoto(e) {
    const file = e.target.files[0]
    if (!file) {
      return
    }
    const img = new Image()
    img.onload = function () {
      const canvas = document.createElement('canvas')
      canvas.width = 400
      canvas.height = img.height * 400 / img.width
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height)
      setPhoto(canvas.toDataURL('image/jpeg', 0.8))
    }
    img.src = URL.createObjectURL(file)
  }  

  async function save() {
    if (form.name.trim() === '' || form.lastSeen.trim() === '' || form.phone.trim() === '') {
      alert('Please fill in cat name, last seen and phone.')
      return
    }
    localStorage.setItem('report', JSON.stringify(form))
    setReport(form)
    if (photo) {
      localStorage.setItem('photo', photo)
    }

    const result = await db.from('reports').insert({
      status: form.status,
      name: form.name,
      description: form.description,
      last_seen: form.lastSeen,
      phone: form.phone,
      photo: photo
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
      <ReportForm form={form} setForm={setForm} onSave={save} onPhoto={handlePhoto} />
      {reportId && (
        <div>
          <p><button onClick={updateStatus}>Update status on my link</button></p>
          <p><a href={link}>{link}</a></p>
        </div>
      )}
      <hr />
      {report && <ReportCard report={report} photo={photo} />}
    </div>
  )
}

export default App