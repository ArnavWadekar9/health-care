const HealthReports = ({ onReportClick }) => {
  const reports = [
    { name: 'Medical Check Up Report.pdf', size: '2 MB', action: '✓' },
    { name: 'Blood Count Report.docx', size: '5 MB', action: '⬇' },
    { name: 'Heart ECG Report.docx', size: '10 MB', action: '⬇' },
    { name: 'MRI of brain Report.png', size: '25.8 MB', action: '⬇' },
  ]

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">Health Reports</h3>
        <span className="view-all">View All</span>
      </div>
      <div>
        {reports.map((report) => (
          <div
            key={report.name}
            className="report-item"
            onClick={() => onReportClick('report', report)}
          >
            <div className="report-icon">📄</div>
            <div className="report-info">
              <div className="report-name">{report.name}</div>
              <div className="report-size">{report.size}</div>
            </div>
            <div className="report-action">{report.action}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default HealthReports
