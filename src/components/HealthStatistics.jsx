const HealthStatistics = () => {
  return (
    <>
      <div className="section-header" style={{ marginTop: '3rem' }}>
        <h2 className="section-title">Health Statistics</h2>
        <span className="view-all">Jan 2024 - 5 Day interval ▾</span>
      </div>

      <div className="card" style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ width: '12px', height: '12px', background: 'var(--primary)', borderRadius: '50%' }}></div>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Calories</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ width: '12px', height: '12px', background: 'var(--success)', borderRadius: '50%' }}></div>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Carbohydrate</span>
            </div>
          </div>
        </div>
        <div style={{ height: '300px', background: 'var(--bg-main)', borderRadius: '10px', padding: '2rem', position: 'relative' }}>
          <svg width="100%" height="100%" viewBox="0 0 800 250">
            <line x1="0" y1="50" x2="800" y2="50" stroke="var(--border)" strokeWidth="1"/>
            <line x1="0" y1="100" x2="800" y2="100" stroke="var(--border)" strokeWidth="1"/>
            <line x1="0" y1="150" x2="800" y2="150" stroke="var(--border)" strokeWidth="1"/>
            <line x1="0" y1="200" x2="800" y2="200" stroke="var(--border)" strokeWidth="1"/>
            
            <polyline points="0,180 100,160 200,120 300,140 400,100 500,110 600,80 700,100 800,90" 
                      fill="none" stroke="#0891b2" strokeWidth="3"/>
            {[0, 100, 200, 300, 400, 500, 600, 700, 800].map((x, i) => {
              const y = [180, 160, 120, 140, 100, 110, 80, 100, 90][i]
              return <circle key={`cal-${i}`} cx={x} cy={y} r="5" fill="#0891b2"/>
            })}
            
            <polyline points="0,200 100,190 200,160 300,150 400,130 500,140 600,110 700,130 800,120" 
                      fill="none" stroke="#10b981" strokeWidth="3"/>
            {[0, 100, 200, 300, 400, 500, 600, 700, 800].map((x, i) => {
              const y = [200, 190, 160, 150, 130, 140, 110, 130, 120][i]
              return <circle key={`carb-${i}`} cx={x} cy={y} r="5" fill="#10b981"/>
            })}
          </svg>
        </div>
      </div>

      <div className="content-grid">
        <div className="card">
          <h3 className="card-title">Activity Overview</h3>
          <div style={{ height: '250px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', gap: '1rem', padding: '1rem', background: 'var(--bg-main)', borderRadius: '10px' }}>
            {[150, 180, 120, 200, 160, 140, 110].map((height, i) => (
              <div key={i} style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ height: `${height}px`, background: 'linear-gradient(to top, var(--primary), var(--primary-light))', borderRadius: '8px', marginBottom: '0.5rem' }}></div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}
                </span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'var(--bg-main)', borderRadius: '10px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Daily Average Steps</span>
              <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>8,247</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Weekly Goal Progress</span>
              <span style={{ color: 'var(--success)', fontWeight: 600 }}>82%</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Sleep Pattern</h3>
          <div style={{ position: 'relative', height: '250px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="200" height="200" viewBox="0 0 200 200">
              <circle cx="100" cy="100" r="90" fill="none" stroke="var(--border)" strokeWidth="20"/>
              <circle cx="100" cy="100" r="90" fill="none" stroke="var(--primary)" strokeWidth="20" 
                      strokeDasharray="440" strokeDashoffset="110" 
                      transform="rotate(-90 100 100)" strokeLinecap="round"/>
              <text x="100" y="95" textAnchor="middle" fill="var(--text-primary)" fontSize="32" fontWeight="700">7.5h</text>
              <text x="100" y="115" textAnchor="middle" fill="var(--text-secondary)" fontSize="14">avg sleep</text>
            </svg>
          </div>
          <div style={{ marginTop: '1rem' }}>
            {[
              { label: 'Deep Sleep', value: '2.5h', percent: 33 },
              { label: 'Light Sleep', value: '4h', percent: 53 },
              { label: 'REM Sleep', value: '1h', percent: 14 }
            ].map((sleep, i) => (
              <div key={i} style={{ padding: '1rem', background: 'var(--bg-main)', borderRadius: '10px', marginBottom: i < 2 ? '0.75rem' : '0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{sleep.label}</span>
                  <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{sleep.value}</span>
                </div>
                <div style={{ width: '100%', height: '6px', background: 'var(--border)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ width: `${sleep.percent}%`, height: '100%', background: i === 0 ? 'var(--primary)' : i === 1 ? 'var(--primary-light)' : 'var(--success)' }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Medication Adherence</h3>
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <div style={{ fontSize: '3rem', fontWeight: 700, color: 'var(--success)', marginBottom: '0.5rem' }}>95%</div>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Compliance Rate</p>
          </div>
          <div>
            {[
              { title: 'This Week', detail: '20 of 21 doses taken', icon: '✅' },
              { title: 'Last Month', detail: '88 of 90 doses taken', icon: '✅' },
              { title: 'Missed Doses', detail: '3 in last 30 days', icon: '⚠️' }
            ].map((item, i) => (
              <div key={i} style={{ padding: '1rem', background: 'var(--bg-main)', borderRadius: '10px', marginBottom: i < 2 ? '0.75rem' : '0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>{item.title}</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{item.detail}</div>
                  </div>
                  <div style={{ fontSize: '1.5rem' }}>{item.icon}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default HealthStatistics
