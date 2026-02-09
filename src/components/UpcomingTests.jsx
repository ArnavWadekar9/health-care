const UpcomingTests = ({ onTestClick }) => {
  const tests = [
    { name: 'ECG Test', frequency: 'Every month', date: '20/04/24', icon: '📊', iconClass: 'ecg' },
    { name: 'Blood Test', frequency: 'Every Month', date: '20/04/24', icon: '💉', iconClass: 'blood' },
    { name: 'Diagnosis Test', frequency: 'Every Month', date: '20/04/24', icon: '🔬', iconClass: 'diagnosis' },
    { name: 'Urine Test', frequency: 'Every month', date: '20/04/24', icon: '🧪', iconClass: 'urine' },
  ]

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">Upcoming Test</h3>
        <span className="view-all">View All</span>
      </div>
      <div>
        {tests.map((test) => (
          <div
            key={test.name}
            className="test-item"
            onClick={() => onTestClick('test', test)}
          >
            <div className={`test-icon ${test.iconClass}`}>{test.icon}</div>
            <div className="test-info">
              <div className="test-name">{test.name}</div>
              <div className="test-frequency">{test.frequency}</div>
            </div>
            <div className="test-date">{test.date}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default UpcomingTests
