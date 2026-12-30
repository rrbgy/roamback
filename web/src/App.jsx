import { useState } from 'react'
import ReportForm from './ReportForm.jsx'
import ReportCard from './ReportCard.jsx'

function App() {
  const saved = JSON.parse(localStorage.getItem('report'))
  const empty = { status: 'LOST', name: '', description: '', lastSeen: '', phone: '' }

  const [form, setForm] = useState(saved || empty)
  const [report, setReport] = useState(saved)

  function save() {
    if (form.name.trim() === '' || form.lastSeen.trim() === '' || form.phone.trim() === '') {
      alert('Please fill in cat name, last seen and phone.')
      return
    }
    localStorage.setItem('report', JSON.stringify(form))
    setReport(form)
  }

  return (
    <div>
      <h1>roamback</h1>
      <ReportForm form={form} setForm={setForm} onSave={save} />
      <hr />
      {report && <ReportCard report={report} />}
    </div>
  )
}

export default App