const MedicalHistory = ({ onHistoryClick }) => {
  const history = [
    { name: 'Covid-19', doctor: 'Dr. Anjan Sharma', icon: '🦠' },
    { name: 'Surgery for Appendicitis', doctor: 'Dr. Sushant Seth', icon: '✂️' },
    { name: 'Pranine Inspection', doctor: 'Dr. Nikath Kumbale', icon: '🔍' },
    { name: 'Ankle Fracture', doctor: 'Dr. Vaishita Gupta', icon: '🦴' },
  ]

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">Medical History</h3>
        <span className="view-all">View All</span>
      </div>
      <div>
        {history.map((item) => (
          <div
            key={item.name}
            className="history-item"
            onClick={() => onHistoryClick('history', item)}
          >
            <div className="history-icon">{item.icon}</div>
            <div className="history-info">
              <div className="history-name">{item.name}</div>
              <div className="history-doctor">{item.doctor}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MedicalHistory
