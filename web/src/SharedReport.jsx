import { useState, useEffect } from 'react'
import { db } from './supabase.js'
import ReportCard from './ReportCard.jsx'
import Sightings from './Sightings.jsx'
import Flyer from './Flyer.jsx'

function SharedReport({ id }) {
  const [report, setReport] = useState(null)
  const [message, setMessage] = useState('Loading...')

  useEffect(() => {
    async function load() {
      const result = await db.from('reports').select().eq('id', id).single()
      if (result.error) {
        setMessage('Report not found')
        return
      }
      const row = result.data
      setReport({
        status: row.status,
        name: row.name,
        description: row.description,
        lastSeen: row.last_seen,
        phone: row.phone,
        photo: row.photo
      })
    }
    load()
  }, [id])

  return (
    <div>
      <h1>roamback</h1>
      {report ? <ReportCard report={report} photo={report.photo} /> : <p>{message}</p>}
      {report && <Sightings id={id} />}     
      {report && <Flyer />} 
    </div>
  )
}

export default SharedReport