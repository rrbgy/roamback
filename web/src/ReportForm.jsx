function ReportForm({ form, setForm, onSave, onPhoto }) {
  return (
    <div>
      <p>Photo: <input type="file" accept="image/*" onChange={onPhoto} /></p>
      <p>Cat name: <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></p>
      <p>Description: <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></p>
      <p>Last seen: <input value={form.lastSeen} onChange={(e) => setForm({ ...form, lastSeen: e.target.value })} /></p>
      <p>Your phone: <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></p>
      <p>Status:
        <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
          <option>LOST</option>
          <option>FOUND</option>
        </select>
      </p>
      <button onClick={onSave}>Create report</button>
    </div>
  )
}

export default ReportForm