const Modal = ({ type, data, onClose }) => {
  const handleBackdropClick = (e) => {
    if (e.target.className.includes('modal')) {
      onClose()
    }
  }

  const renderModalContent = () => {
    switch (type) {
      case 'vital':
        return (
          <>
            <div className="modal-header">
              <h3 className="modal-title">{data?.name || 'Vital Sign Details'}</h3>
              <button className="close-btn" onClick={onClose}>&times;</button>
            </div>
            <div className="modal-body">
              <div className="detail-row">
                <span className="detail-label">Current Reading</span>
                <span className="detail-value">{data?.value} {data?.unit}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Status</span>
                <span className="detail-value">
                  <span className="vital-status status-normal">{data?.status}</span>
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Last Updated</span>
                <span className="detail-value">Feb 9, 2026 10:30 AM</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Normal Range</span>
                <span className="detail-value">
                  {data?.name === 'Blood Sugar' && '70-100 mg/dL'}
                  {data?.name === 'Heart Rate' && '60-100 BPM'}
                  {data?.name === 'Blood Pressure' && '90-120 / 60-80 mmHg'}
                  {data?.name === 'Hemoglobin' && '13.5-17.5 g/dL'}
                </span>
              </div>
              <div className="chart-container">
                <p style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '2rem' }}>
                  📈 7-Day Trend Chart<br />
                  <small>Historical data visualization</small>
                </p>
              </div>
              <div className="detail-row">
                <span className="detail-label">Notes</span>
                <span className="detail-value">Readings have been stable. Continue current monitoring schedule.</span>
              </div>
            </div>
          </>
        )

      case 'report':
        return (
          <>
            <div className="modal-header">
              <h3 className="modal-title">Report Details</h3>
              <button className="close-btn" onClick={onClose}>&times;</button>
            </div>
            <div className="modal-body">
              <div className="detail-row">
                <span className="detail-label">File Name</span>
                <span className="detail-value">{data?.name}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">File Size</span>
                <span className="detail-value">{data?.size}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Upload Date</span>
                <span className="detail-value">Jan 15, 2024</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Uploaded By</span>
                <span className="detail-value">Dr. Sushant Seth</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Category</span>
                <span className="detail-value">General Checkup</span>
              </div>
              <div className="chart-container">
                <h4 style={{ marginBottom: '1rem' }}>Summary</h4>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                  Overall health status shows normal parameters. Blood pressure, heart rate, and other vital signs are within healthy ranges. No immediate concerns identified. Patient advised to maintain current lifestyle and medication regimen.
                </p>
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                <button style={{ flex: 1, padding: '0.75rem', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 500 }}>Download Report</button>
                <button style={{ flex: 1, padding: '0.75rem', background: 'var(--bg-main)', color: 'var(--text-primary)', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 500 }}>Share</button>
              </div>
            </div>
          </>
        )

      case 'history':
        return (
          <>
            <div className="modal-header">
              <h3 className="modal-title">Medical History: {data?.name}</h3>
              <button className="close-btn" onClick={onClose}>&times;</button>
            </div>
            <div className="modal-body">
              <div className="detail-row">
                <span className="detail-label">Condition</span>
                <span className="detail-value">{data?.name}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Attending Physician</span>
                <span className="detail-value">{data?.doctor}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Date</span>
                <span className="detail-value">March 15, 2023</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Duration</span>
                <span className="detail-value">14 days</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Status</span>
                <span className="detail-value">
                  <span className="vital-status" style={{ background: '#d1fae5', color: '#065f46' }}>Recovered</span>
                </span>
              </div>
              <div className="chart-container">
                <h4 style={{ marginBottom: '1rem' }}>Treatment Details</h4>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                  Patient presented with fever, cough, and fatigue. PCR test confirmed Covid-19. Home isolation prescribed with symptomatic treatment. Regular monitoring showed gradual improvement. Full recovery achieved after 14 days with no complications.
                </p>
              </div>
              <div className="chart-container">
                <h4 style={{ marginBottom: '1rem' }}>Prescribed Medications</h4>
                <ul style={{ color: 'var(--text-secondary)', lineHeight: 2 }}>
                  <li>Paracetamol 500mg - Every 6 hours</li>
                  <li>Vitamin C 1000mg - Daily</li>
                  <li>Zinc supplements - Daily</li>
                  <li>Cough syrup - As needed</li>
                </ul>
              </div>
            </div>
          </>
        )

      case 'test':
        return (
          <>
            <div className="modal-header">
              <h3 className="modal-title">Upcoming Test Details</h3>
              <button className="close-btn" onClick={onClose}>&times;</button>
            </div>
            <div className="modal-body">
              <div className="detail-row">
                <span className="detail-label">Test Name</span>
                <span className="detail-value">{data?.name}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Scheduled Date</span>
                <span className="detail-value">April 20, 2024</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Time</span>
                <span className="detail-value">10:00 AM</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Location</span>
                <span className="detail-value">Cardiology Department, 3rd Floor</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Frequency</span>
                <span className="detail-value">{data?.frequency}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Ordering Physician</span>
                <span className="detail-value">Dr. Sushant Seth</span>
              </div>
              <div className="chart-container">
                <h4 style={{ marginBottom: '1rem' }}>Preparation Instructions</h4>
                <ul style={{ color: 'var(--text-secondary)', lineHeight: 2 }}>
                  <li>Arrive 15 minutes before scheduled time</li>
                  <li>Bring previous test results</li>
                  <li>Wear comfortable, loose-fitting clothing</li>
                  <li>Continue regular medications unless advised otherwise</li>
                  <li>No special dietary restrictions</li>
                </ul>
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                <button style={{ flex: 1, padding: '0.75rem', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 500 }}>Confirm Appointment</button>
                <button style={{ flex: 1, padding: '0.75rem', background: 'var(--bg-main)', color: 'var(--text-primary)', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 500 }}>Reschedule</button>
              </div>
            </div>
          </>
        )

      case 'dashboard':
        return (
          <>
            <div className="modal-header">
              <h3 className="modal-title">Dashboard Overview</h3>
              <button className="close-btn" onClick={onClose}>&times;</button>
            </div>
            <div className="modal-body">
              <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Welcome to Your Dashboard</h3>
                <p style={{ color: 'var(--text-secondary)' }}>Here's a quick overview of your health metrics</p>
              </div>
              <div className="chart-container">
                <h4 style={{ marginBottom: '1rem' }}>Today's Summary</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                  {[
                    { label: 'Steps Taken', value: '8,247', trend: '+12% vs yesterday', color: 'var(--primary)' },
                    { label: 'Calories Burned', value: '2,145', trend: 'Goal: 2,000 kcal', color: 'var(--success)' },
                    { label: 'Water Intake', value: '6/8', trend: 'glasses', color: 'var(--info)' },
                    { label: 'Sleep Quality', value: '7.5h', trend: 'Good', color: 'var(--warning)' }
                  ].map((stat, i) => (
                    <div key={i} style={{ padding: '1rem', background: 'var(--bg-main)', borderRadius: '10px' }}>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>{stat.label}</div>
                      <div style={{ fontSize: '1.75rem', fontWeight: 700, color: stat.color }}>{stat.value}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--success)', marginTop: '0.25rem' }}>{stat.trend}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )

      case 'aboutus':
        return (
          <>
            <div className="modal-header">
              <h3 className="modal-title">About FloraCare</h3>
              <button className="close-btn" onClick={onClose}>&times;</button>
            </div>
            <div className="modal-body">
              <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <div style={{ width: '80px', height: '80px', background: 'var(--primary)', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', fontSize: '2.5rem' }}>🌺</div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>FloraCare Healthcare</h3>
                <p style={{ color: 'var(--text-secondary)' }}>Your Partner in Health & Wellness</p>
              </div>
              <div className="chart-container">
                <h4 style={{ marginBottom: '1rem' }}>Our Mission</h4>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                  FloraCare is dedicated to providing comprehensive, patient-centered healthcare solutions. We leverage cutting-edge technology and compassionate care to ensure our patients receive the best possible medical attention and support throughout their healthcare journey.
                </p>
              </div>
            </div>
          </>
        )

      case 'contact':
        return (
          <>
            <div className="modal-header">
              <h3 className="modal-title">Contact Us</h3>
              <button className="close-btn" onClick={onClose}>&times;</button>
            </div>
            <div className="modal-body">
              <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Get in Touch</h3>
                <p style={{ color: 'var(--text-secondary)' }}>We're here to help you with all your healthcare needs</p>
              </div>
              <div className="chart-container">
                <h4 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Contact Information</h4>
                {[
                  { icon: '📞', title: 'Phone', lines: ['Emergency: +1 (555) 911-0000', 'General: +1 (555) 234-5678'], bg: 'var(--primary)' },
                  { icon: '✉️', title: 'Email', lines: ['info@floracare.com', 'support@floracare.com'], bg: 'var(--success)' },
                  { icon: '📍', title: 'Address', lines: ['123 Healthcare Boulevard', 'Medical District, Mumbai 400001'], bg: 'var(--info)' }
                ].map((contact, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: 'var(--bg-main)', borderRadius: '10px', marginBottom: '1rem' }}>
                    <div style={{ width: '50px', height: '50px', background: contact.bg, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', color: 'white' }}>{contact.icon}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>{contact.title}</div>
                      {contact.lines.map((line, j) => (
                        <div key={j} style={{ color: 'var(--text-secondary)' }}>{line}</div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )

      default:
        return null
    }
  }

  return (
    <div className="modal active" onClick={handleBackdropClick}>
      <div className="modal-content">
        {renderModalContent()}
      </div>
    </div>
  )
}

export default Modal
