const VitalSigns = ({ onVitalClick }) => {
  const vitals = [
    {
      name: 'Blood Sugar',
      value: '80',
      unit: 'mg/dL',
      icon: '🩸',
      iconClass: 'sugar',
      status: 'Normal',
    },
    {
      name: 'Heart Rate',
      value: '98',
      unit: 'BPM',
      icon: '❤️',
      iconClass: 'heart',
      status: 'Normal',
    },
    {
      name: 'Blood Pressure',
      value: '90',
      unit: '/ 72 mmHg',
      icon: '💙',
      iconClass: 'pressure',
      status: 'Normal',
    },
    {
      name: 'Hemoglobin',
      value: '14',
      unit: 'g/d',
      icon: '🔴',
      iconClass: 'hemoglobin',
      status: 'Normal',
    },
  ]

  return (
    <>
      <div className="section-header">
        <h2 className="section-title">Vital Sign's</h2>
        <span className="view-all">Jan 2024 ▾</span>
      </div>

      <div className="vitals-grid">
        {vitals.map((vital) => (
          <div
            key={vital.name}
            className="vital-card"
            onClick={() => onVitalClick('vital', vital)}
          >
            <div className={`vital-icon ${vital.iconClass}`}>{vital.icon}</div>
            <div className="vital-name">{vital.name}</div>
            <div className="vital-value">
              {vital.value} <span className="vital-unit">{vital.unit}</span>
            </div>
            <span className="vital-status status-normal">{vital.status}</span>
          </div>
        ))}
      </div>
    </>
  )
}

export default VitalSigns
