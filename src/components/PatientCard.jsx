const PatientCard = () => {
  const patientInfo = [
    { label: 'Patient ID', value: '#83947' },
    { label: 'Blood Group', value: 'O+' },
    { label: 'BMI', value: '24.5' },
    { label: 'Height', value: '5.8 ft' },
    { label: 'Weight', value: '55 kg' },
    { label: 'Contact', value: '8453845445' },
  ]

  return (
    <div className="patient-card">
      <div className="patient-avatar"></div>
      <div className="patient-details">
        <h2 className="patient-name">Mr. Kunal Shah</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          62 year • male
        </p>
        <div className="patient-meta">
          {patientInfo.map((info) => (
            <div key={info.label} className="meta-item">
              <span className="meta-label">{info.label}</span>
              <span className="meta-value">{info.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default PatientCard
