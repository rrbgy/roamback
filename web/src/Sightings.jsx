import { useState, useEffect } from 'react'
import { db } from './supabase.js'

function Sightings({ id }) {
  const [list, setList] = useState([])
  const [place, setPlace] = useState('')
  const [seenWhen, setSeenWhen] = useState('')
  const [note, setNote] = useState('')
  const [sent, setSent] = useState(0)

  useEffect(() => {
    async function load() {
      const result = await db.from('sightings').select().eq('report_id', id).order('created_at')
      if (!result.error) {
        setList(result.data)
      }
    }
    load()
  }, [id, sent])

  async function send() {
    if (place.trim() === '' || seenWhen.trim() === '') {
      alert('Please fill in where and when.')
      return
    }
    const result = await db.from('sightings').insert({
      report_id: id,
      place: place,
      seen_when: seenWhen,
      note: note
    })
    if (result.error) {
      alert('Could not send: ' + result.error.message)
      return
    }
    setPlace('')
    setSeenWhen('')
    setNote('')
    setSent(sent + 1)
  }

  return (
    <div className="no-print">
      <h3>Seen this cat?</h3>
      <p>Where: <input value={place} onChange={(e) => setPlace(e.target.value)} /></p>
      <p>When: <input value={seenWhen} onChange={(e) => setSeenWhen(e.target.value)} /></p>
      <p>Note: <input value={note} onChange={(e) => setNote(e.target.value)} /></p>
      <button onClick={send}>Send sighting</button>
      <ul>
        {list.map((sighting) => (
          <li key={sighting.id}>{sighting.place}, {sighting.seen_when}. {sighting.note}</li>
        ))}
      </ul>
    </div>
  )
}

export default Sightings