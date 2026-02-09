const TopBar = () => {
  return (
    <div className="top-bar">
      <div className="search-bar">
        <span style={{ color: 'var(--text-light)', marginRight: '0.5rem' }}>🔍</span>
        <input type="text" placeholder="Search patient name or ID" />
      </div>
      <div className="user-profile">
        <div className="notification-icon">
          <span style={{ fontSize: '1.5rem' }}>🔔</span>
          <div className="notification-badge"></div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div className="user-avatar">DS</div>
          <div className="user-info">
            <h4>Dr. Sushant Seth</h4>
            <p>Cardiologist</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TopBar
