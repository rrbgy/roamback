function ReportCard({ report }) {
  return (
    <div>
      <h2>{report.status}: {report.name}</h2>
      <p>{report.description}</p>
      <p>Last seen: {report.lastSeen}</p>
      <p>Call or text: {report.phone}</p>
    </div>
  )
}

export default ReportCard