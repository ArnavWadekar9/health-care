import { useState } from 'react'

const Sidebar = ({ onNavClick }) => {
  const [activeNav, setActiveNav] = useState('Dashboard')

  const navItems = [
    { icon: '📊', label: 'Dashboard' },
    { icon: '👁️', label: 'Overview' },
    { icon: '📅', label: 'Appointment' },
    { icon: '📄', label: 'Health Reports' },
    { icon: '🏥', label: 'Medical History' },
    { icon: '🧪', label: 'Upcoming Test' },
    { icon: '📝', label: 'Doctor Notes' },
    { icon: 'ℹ️', label: 'About Us' },
    { icon: '📞', label: 'Contact' },
  ]

  const handleNavClick = (label) => {
    setActiveNav(label)
    onNavClick(label.toLowerCase().replace(/\s+/g, ''), null)
  }

  return (
    <aside className="sidebar">
      <div className="logo">
        <div className="logo-icon">🌺</div>
        <div className="logo-text">FloraCare</div>
      </div>
      <nav>
        {navItems.map((item) => (
          <div
            key={item.label}
            className={`nav-item ${activeNav === item.label ? 'active' : ''}`}
            onClick={() => handleNavClick(item.label)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.label}</span>
          </div>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
