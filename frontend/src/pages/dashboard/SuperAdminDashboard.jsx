import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getStoredAuth, logoutUser } from '../../services/authService'
import '../../styles/dashboard.css'

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'grid' },
  { id: 'student', label: 'Student', icon: 'cap' },
  { id: 'courses', label: 'Courses', icon: 'medal' },
  { id: 'meetings', label: 'Meetings', icon: 'users' },
  { id: 'calendar', label: 'Update Calender', icon: 'calendar' },
  { id: 'homeworks', label: 'Homeworks', icon: 'book' },
]

const KPI_CARDS = [
  { id: 'students', value: '1256', label: 'Students', theme: 'sm-kpi-orange', icon: 'cap' },
  { id: 'teachers', value: '102', label: 'Teachers', theme: 'sm-kpi-purple', icon: 'screen' },
  { id: 'private', value: '102', label: 'Private Teachers', theme: 'sm-kpi-cyan', icon: 'user' },
  { id: 'revenue', value: '$62532', label: 'Total Revenue', theme: 'sm-kpi-indigo', icon: 'cash' },
]

const CHART_SERIES = {
  Present: {
    color: '#FA9057',
    path: 'M 40 90 C 90 128, 120 120, 160 88 C 200 58, 225 46, 265 56 C 305 68, 330 122, 375 112 C 415 102, 435 76, 480 86 C 505 92, 520 98, 535 102',
    area: 'M 40 90 C 90 128, 120 120, 160 88 C 200 58, 225 46, 265 56 C 305 68, 330 122, 375 112 C 415 102, 435 76, 480 86 C 505 92, 520 98, 535 102 L 535 155 L 40 155 Z',
    dots: [
      { cx: 40, cy: 90 },
      { cx: 145, cy: 100 },
      { cx: 235, cy: 52 },
      { cx: 325, cy: 84 },
      { cx: 412, cy: 98 },
      { cx: 500, cy: 92 },
    ],
  },
  Absent: {
    color: '#17C5E8',
    path: 'M 40 112 C 90 95, 130 124, 175 108 C 215 92, 245 78, 285 95 C 325 112, 355 62, 405 70 C 445 76, 485 115, 535 96',
    area: 'M 40 112 C 90 95, 130 124, 175 108 C 215 92, 245 78, 285 95 C 325 112, 355 62, 405 70 C 445 76, 485 115, 535 96 L 535 155 L 40 155 Z',
    dots: [
      { cx: 40, cy: 112 },
      { cx: 145, cy: 116 },
      { cx: 235, cy: 88 },
      { cx: 325, cy: 96 },
      { cx: 412, cy: 71 },
      { cx: 500, cy: 106 },
    ],
  },
  Earning: {
    color: '#7C6FF2',
    path: 'M 40 124 C 95 108, 135 80, 185 88 C 225 94, 255 60, 305 52 C 350 45, 385 88, 435 72 C 475 60, 505 46, 535 54',
    area: 'M 40 124 C 95 108, 135 80, 185 88 C 225 94, 255 60, 305 52 C 350 45, 385 88, 435 72 C 475 60, 505 46, 535 54 L 535 155 L 40 155 Z',
    dots: [
      { cx: 40, cy: 124 },
      { cx: 145, cy: 88 },
      { cx: 235, cy: 76 },
      { cx: 325, cy: 52 },
      { cx: 412, cy: 78 },
      { cx: 500, cy: 50 },
    ],
  },
}

const SUBJECT_TASKS = [
  { id: 'math', subject: 'Mathematics', percent: 80, color: '#FA9057', labelColor: '#FA9057', tag: 'Math' },
  { id: 'eng1', subject: 'English', percent: 92, color: '#8478F4', labelColor: '#8478F4', tag: 'English' },
  { id: 'phys', subject: 'Physics', percent: 75, color: '#17C5E8', labelColor: '#17C5E8', tag: 'Physics' },
  { id: 'eng2', subject: 'English 02', percent: 60, color: '#3E47A3', labelColor: '#3E47A3', tag: 'Eng 02' },
  { id: 'islam', subject: 'Islam', percent: 96, color: '#E5E7EE', labelColor: '#6F758E', tag: 'Islam', isLight: true },
]

const TOP_STUDENTS_BY_CLASS = {
  'Class 8th': [
    { id: 's1', name: 'Lucas Jones', initials: 'LJ', score: 'Allover score: 90%', bg: '#FA9057' },
    { id: 's2', name: 'Maya Verma', initials: 'MV', score: 'Allover score: 89%', bg: '#7C6FF2' },
    { id: 's3', name: 'Aarav Sharma', initials: 'AS', score: 'Allover score: 87%', bg: '#17C5E8' },
  ],
  'Class 9th': [
    { id: 's4', name: 'Riya Patel', initials: 'RP', score: 'Allover score: 94%', bg: '#7C6FF2' },
    { id: 's5', name: 'Kabir Mehta', initials: 'KM', score: 'Allover score: 91%', bg: '#FA9057' },
    { id: 's6', name: 'Elena Brooks', initials: 'EB', score: 'Allover score: 88%', bg: '#3E47A3' },
  ],
  'Class 10th': [
    { id: 's7', name: 'Ananya Roy', initials: 'AR', score: 'Allover score: 95%', bg: '#17C5E8' },
    { id: 's8', name: 'Dev Kapoor', initials: 'DK', score: 'Allover score: 92%', bg: '#FA9057' },
    { id: 's9', name: 'Noah Adams', initials: 'NA', score: 'Allover score: 89%', bg: '#7C6FF2' },
  ],
}

const GROUPS_LIST = [
  { id: 'g1', name: "Teacher's Group", preview: "Wade Warren: I'm facing issue...", badge: 'TG', bg: '#FA9057' },
  { id: 'g2', name: 'Class 10th', preview: 'These Formulae include...', badge: '10', bg: '#3B449E' },
  { id: 'g3', name: 'Notice Board', preview: 'Pair of Linear Equations...', badge: 'NB', bg: '#7C6FF2' },
]

const WEEKDAYS = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA']
const MONTHS_AXIS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov']

function buildCalendarDays(year, month) {
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const prevMonthDays = new Date(year, month, 0).getDate()

  const cells = []
  for (let i = firstDay - 1; i >= 0; i -= 1) {
    const day = prevMonthDays - i
    cells.push({ key: `prev-${day}`, day, inMonth: false })
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push({ key: `curr-${day}`, day, inMonth: true })
  }
  let nextDay = 1
  while (cells.length < 35) {
    cells.push({ key: `next-${nextDay}`, day: nextDay, inMonth: false })
    nextDay += 1
  }
  return cells
}

function NavIcon({ name }) {
  switch (name) {
    case 'grid':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="2" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="2" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="2" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="2" />
        </svg>
      )
    case 'cap':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="m2 9 10-5 10 5-10 5L2 9Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M6 11v5c0 1.8 2.7 3 6 3s6-1.2 6-3v-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    case 'medal':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="9" r="5" stroke="currentColor" strokeWidth="2" />
          <path d="M9 13.5 7 21l5-2.5L17 21l-2-7.5" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      )
    case 'users':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="9" cy="8" r="3.5" stroke="currentColor" strokeWidth="2" />
          <path d="M3 19c0-3 2.7-5 6-5s6 2 6 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M16 7.5a3 3 0 0 1 0 5M21 19c0-2.4-1.7-4.2-4-4.7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    case 'calendar':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="2" />
          <path d="M8 3v4M16 3v4M3 10h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    case 'book':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 5a2 2 0 0 1 2-2h12v17H6a2 2 0 0 0-2 2V5Z" stroke="currentColor" strokeWidth="2" />
          <path d="M4 18h14" stroke="currentColor" strokeWidth="2" />
        </svg>
      )
    default:
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      )
  }
}

function KpiBadgeIcon({ type }) {
  if (type === 'cap') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="m2 9 10-5 10 5-10 5L2 9Z" fill="#FA9057" />
        <path d="M6 12v4c0 1.7 2.7 3 6 3s6-1.3 6-3v-4" stroke="#FA9057" strokeWidth="2" strokeLinecap="round" />
      </svg>
    )
  }
  if (type === 'screen') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="4" width="18" height="12" rx="2" stroke="#7C6FF2" strokeWidth="2" />
        <path d="M8 20h8M12 16v4" stroke="#7C6FF2" strokeWidth="2" strokeLinecap="round" />
      </svg>
    )
  }
  if (type === 'user') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="8" r="4" fill="#17C5E8" />
        <path d="M5 20c0-3.3 3.1-5.5 7-5.5s7 2.2 7 5.5" fill="#17C5E8" />
      </svg>
    )
  }
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8" stroke="#3E47A3" strokeWidth="2" />
      <path d="M12 8v8M14.5 9.8c0-.9-1.1-1.5-2.5-1.5s-2.5.6-2.5 1.5c0 2 5 1.5 5 3.6 0 1-1.1 1.6-2.5 1.6s-2.5-.6-2.5-1.6" stroke="#3E47A3" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function SuperAdminDashboard() {
  const navigate = useNavigate()
  const { user } = getStoredAuth()

  const [darkMode, setDarkMode] = useState(false)
  const [activeMetric, setActiveMetric] = useState('Present')
  const [selectedClass, setSelectedClass] = useState('Class 8th')
  const [menuOpen, setMenuOpen] = useState(false)
  const [notice, setNotice] = useState('')

  const [calMonth, setCalMonth] = useState(() => {
    const today = new Date()
    return { year: today.getFullYear(), month: today.getMonth() }
  })
  const [selectedDay, setSelectedDay] = useState(() => new Date().getDate())

  const activeChart = CHART_SERIES[activeMetric]
  const calendarCells = buildCalendarDays(calMonth.year, calMonth.month)
  const monthLabel = new Date(calMonth.year, calMonth.month, 1).toLocaleString('en-US', {
    month: 'long',
    year: 'numeric',
  })
  const studentsList = TOP_STUDENTS_BY_CLASS[selectedClass] || TOP_STUDENTS_BY_CLASS['Class 8th']
  const displayName = user?.username || 'Super Admin'
  const initials = displayName.slice(0, 2).toUpperCase()

  const handleLogout = () => {
    logoutUser()
    navigate('/login', { replace: true })
  }

  const handleNavClick = (item) => {
    if (item.id === 'dashboard') {
      setNotice('')
      return
    }
    setNotice(`${item.label} page will open once its backend API is connected.`)
  }

  const shiftMonth = (delta) => {
    setCalMonth((prev) => {
      const next = new Date(prev.year, prev.month + delta, 1)
      return { year: next.getFullYear(), month: next.getMonth() }
    })
  }

  return (
    <div className={`sm-dashboard-shell${darkMode ? ' sm-theme-dark' : ''}`}>
      <aside className="sm-sidebar">
        <div>
          <div className="sm-brand">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M3 6.5C6.5 5 9.5 5.5 12 7.5c2.5-2 5.5-2.5 9-1v11.5c-3.5-1.5-6.5-1-9 1-2.5-2-5.5-2.5-9-1V6.5Z"
                fill="#FA9057"
              />
            </svg>
            <span className="sm-brand-name">SM Info.</span>
          </div>

          <nav className="sm-nav-list" aria-label="Sidebar Navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`sm-nav-item${item.id === 'dashboard' ? ' is-active' : ''}`}
                onClick={() => handleNavClick(item)}
              >
                <NavIcon name={item.icon} />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="sm-sidebar-footer">
          <button
            type="button"
            className="sm-nav-item"
            onClick={() => setNotice('Settings page will be added next.')}
          >
            <NavIcon name="settings" />
            <span>Settings</span>
          </button>
        </div>
      </aside>

      <main className="sm-main">
        <header className="sm-topbar">
          <div>
            <h1 className="sm-page-title">Dashboard</h1>
            <p className="sm-page-subtitle">School Management</p>
          </div>

          <div className="sm-topbar-actions">
            <div className="sm-theme-pill" role="group" aria-label="Theme Toggle">
              <button
                type="button"
                className={`sm-theme-switch-btn${!darkMode ? ' is-selected' : ''}`}
                onClick={() => setDarkMode(false)}
                aria-label="Light mode"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
                  <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
              <button
                type="button"
                className={`sm-theme-switch-btn${darkMode ? ' is-selected' : ''}`}
                onClick={() => setDarkMode(true)}
                aria-label="Dark mode"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M20 14.5A8 8 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                </svg>
              </button>
            </div>

            <button
              type="button"
              className="sm-icon-circle-btn"
              onClick={() => setNotice('Notifications will load once the notifications API is ready.')}
              aria-label="Notifications"
            >
              <span className="sm-notif-dot" />
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9ZM13.7 21a2 2 0 0 1-3.4 0" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
              </svg>
            </button>

            <button
              type="button"
              className="sm-icon-circle-btn"
              onClick={() => setNotice('Messages will load once the messages API is ready.')}
              aria-label="Messages"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.9" />
                <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
              </svg>
            </button>

            <div className="sm-profile-wrapper">
              <button
                type="button"
                className="sm-profile-btn"
                onClick={() => setMenuOpen((prev) => !prev)}
              >
                <span className="sm-avatar">{initials}</span>
                <span className="sm-profile-meta">
                  <span className="sm-profile-name">{displayName}</span>
                  <span className="sm-profile-role">{user?.role || 'SUPER_ADMIN'}</span>
                </span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>

              {menuOpen && (
                <div className="sm-profile-menu">
                  <button
                    type="button"
                    className="sm-profile-menu-btn"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {notice && (
          <div className="sm-notice-banner" role="status">
            <span>{notice}</span>
            <button
              type="button"
              className="sm-notice-close"
              onClick={() => setNotice('')}
              aria-label="Close notice"
            >
              ×
            </button>
          </div>
        )}

        <section className="sm-kpi-grid" aria-label="Key Statistics">
          {KPI_CARDS.map((card) => (
            <article key={card.id} className={`sm-kpi-card ${card.theme}`}>
              <div>
                <p className="sm-kpi-value">{card.value}</p>
                <p className="sm-kpi-label">{card.label}</p>
              </div>
              <span className="sm-kpi-icon-circle">
                <KpiBadgeIcon type={card.icon} />
              </span>
            </article>
          ))}
        </section>

        <section className="sm-middle-grid" aria-label="Analytics Overview">
          <article className="sm-card">
            <div className="sm-card-header">
              <h2 className="sm-card-title">Management Value</h2>
              <div className="sm-pill-tabs">
                <button
                  type="button"
                  className={`sm-pill-tab tab-purple${activeMetric === 'Earning' ? ' is-active' : ''}`}
                  onClick={() => setActiveMetric('Earning')}
                >
                  Earning
                </button>
                <button
                  type="button"
                  className={`sm-pill-tab tab-cyan${activeMetric === 'Absent' ? ' is-active' : ''}`}
                  onClick={() => setActiveMetric('Absent')}
                >
                  Absent
                </button>
                <button
                  type="button"
                  className={`sm-pill-tab tab-orange${activeMetric === 'Present' ? ' is-active' : ''}`}
                  onClick={() => setActiveMetric('Present')}
                >
                  Present
                </button>
              </div>
            </div>

            <div className="sm-chart-box">
              <svg viewBox="0 0 560 180" className="sm-chart-svg" aria-label="Management Value Chart">
                <defs>
                  <linearGradient id="smChartFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={activeChart.color} stopOpacity="0.28" />
                    <stop offset="100%" stopColor={activeChart.color} stopOpacity="0.02" />
                  </linearGradient>
                </defs>

                {[25, 50, 75, 100, 125, 150].map((y, idx) => {
                  const labelVal = 120 - idx * 20
                  return (
                    <g key={labelVal}>
                      <text x="26" y={y + 3} textAnchor="end" fontSize="9" fill="#9398AD">
                        {labelVal}
                      </text>
                      <line
                        x1="36"
                        y1={y}
                        x2="540"
                        y2={y}
                        stroke="#ECEEF5"
                        strokeDasharray="3 3"
                      />
                    </g>
                  )
                })}

                <path
                  d="M 40 120 C 120 75, 180 122, 260 95 C 340 65, 420 118, 535 78"
                  fill="none"
                  stroke="#D8F3F9"
                  strokeWidth="1.8"
                />
                <path
                  d="M 40 105 C 125 130, 210 60, 310 102 C 395 138, 455 82, 535 110"
                  fill="none"
                  stroke="#E5E1FB"
                  strokeWidth="1.8"
                />

                <path d={activeChart.area} fill="url(#smChartFill)" />
                <path
                  d={activeChart.path}
                  fill="none"
                  stroke={activeChart.color}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />

                {activeChart.dots.map((dot) => (
                  <circle
                    key={`${dot.cx}-${dot.cy}`}
                    cx={dot.cx}
                    cy={dot.cy}
                    r="3.8"
                    fill={activeChart.color}
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                  />
                ))}

                {[
                  { x: 52, label: 'Week1' },
                  { x: 145, label: 'Week2' },
                  { x: 235, label: 'Week3' },
                  { x: 325, label: 'Week4' },
                  { x: 412, label: 'Week5' },
                  { x: 500, label: 'Week6' },
                ].map((tick) => (
                  <text key={tick.label} x={tick.x} y="172" textAnchor="middle" fontSize="9.5" fill="#9398AD">
                    {tick.label}
                  </text>
                ))}
              </svg>
            </div>
          </article>

          <article className="sm-card">
            <div className="sm-donut-wrap">
              <svg viewBox="0 0 200 170" width="100%" height="165" aria-label="Student Distribution">
                <circle
                  cx="100"
                  cy="88"
                  r="48"
                  fill="none"
                  stroke="#ECEEF5"
                  strokeWidth="16"
                />
                <circle
                  cx="100"
                  cy="88"
                  r="48"
                  fill="none"
                  stroke="#FA9057"
                  strokeWidth="16"
                  strokeDasharray="181 302"
                  strokeDashoffset="0"
                  transform="rotate(90 100 88)"
                />
                <circle
                  cx="100"
                  cy="88"
                  r="48"
                  fill="none"
                  stroke="#17C5E8"
                  strokeWidth="16"
                  strokeDasharray="106 302"
                  strokeDashoffset="-181"
                  transform="rotate(90 100 88)"
                />
                <text x="26" y="24" fontSize="11" fontWeight="700" fill="#23263B">5%</text>
                <text x="26" y="36" fontSize="8" fill="#9398AD">Other</text>
                <text x="155" y="24" fontSize="11" fontWeight="700" fill="#23263B">35%</text>
                <text x="155" y="36" fontSize="8" fill="#9398AD">Female</text>
                <text x="64" y="156" fontSize="11" fontWeight="700" fill="#23263B">60%</text>
                <text x="64" y="167" fontSize="8" fill="#9398AD">Male</text>
              </svg>

              <div className="sm-donut-legend">
                <span className="sm-legend-item">
                  <span className="sm-legend-dot" style={{ backgroundColor: '#FA9057' }} />
                  Male 60%
                </span>
                <span className="sm-legend-item">
                  <span className="sm-legend-dot" style={{ backgroundColor: '#17C5E8' }} />
                  Female 35%
                </span>
                <span className="sm-legend-item">
                  <span className="sm-legend-dot" style={{ backgroundColor: '#D6DAE8' }} />
                  Other 5%
                </span>
              </div>
            </div>
          </article>

          <article className="sm-calendar-card" aria-label="Calendar">
            <div className="sm-calendar-header">
              <button
                type="button"
                className="sm-cal-nav-btn"
                onClick={() => shiftMonth(-1)}
                aria-label="Previous month"
              >
                ‹
              </button>
              <span className="sm-cal-month">{monthLabel}</span>
              <button
                type="button"
                className="sm-cal-nav-btn"
                onClick={() => shiftMonth(1)}
                aria-label="Next month"
              >
                ›
              </button>
            </div>

            <div className="sm-cal-grid">
              {WEEKDAYS.map((dayName) => (
                <span key={dayName} className="sm-cal-weekday">
                  {dayName}
                </span>
              ))}
              {calendarCells.map((cell) => (
                <button
                  key={cell.key}
                  type="button"
                  onClick={() => cell.inMonth && setSelectedDay(cell.day)}
                  className={`sm-cal-day${!cell.inMonth ? ' is-muted' : ''}${
                    cell.inMonth && cell.day === selectedDay ? ' is-selected' : ''
                  }`}
                >
                  {cell.day}
                </button>
              ))}
            </div>
          </article>
        </section>

        <section className="sm-bottom-grid" aria-label="Tasks, Students, and Groups">
          <article className="sm-card">
            <div className="sm-card-header">
              <h2 className="sm-card-title">Subject Task</h2>
              <div className="sm-task-legend">
                {SUBJECT_TASKS.map((task) => (
                  <span key={task.id} className="sm-task-legend-item">
                    <span className="sm-task-square" style={{ backgroundColor: task.color }} />
                    {task.tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="sm-task-list">
              {SUBJECT_TASKS.map((task) => (
                <div key={task.id} className="sm-task-row">
                  <span className="sm-task-name" style={{ color: task.labelColor }}>
                    {task.subject}
                  </span>
                  <div className="sm-task-track">
                    <div
                      className={`sm-task-fill${task.isLight ? ' is-light' : ''}`}
                      style={{ width: `${task.percent}%`, backgroundColor: task.color }}
                    >
                      {task.percent}%
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="sm-task-months">
              {MONTHS_AXIS.map((month) => (
                <span key={month}>{month}</span>
              ))}
            </div>
          </article>

          <article className="sm-card">
            <div className="sm-card-header">
              <h2 className="sm-card-title">Top Students</h2>
              <select
                aria-label="Filter class"
                className="sm-select-pill"
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
              >
                <option value="Class 8th">Class 8th</option>
                <option value="Class 9th">Class 9th</option>
                <option value="Class 10th">Class 10th</option>
              </select>
            </div>

            <div className="sm-list-stack">
              {studentsList.map((student) => (
                <div key={student.id} className="sm-list-row">
                  <span className="sm-student-avatar" style={{ backgroundColor: student.bg }}>
                    {student.initials}
                  </span>
                  <div className="sm-row-text">
                    <p className="sm-row-title">{student.name}</p>
                    <p className="sm-row-sub sm-row-sub-orange">{student.score}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="sm-card">
            <div className="sm-card-header">
              <h2 className="sm-card-title">Groups</h2>
              <button
                type="button"
                className="sm-view-all-btn"
                onClick={() => setNotice('Groups directory will open once the Groups API is connected.')}
              >
                View All
              </button>
            </div>

            <div className="sm-list-stack">
              {GROUPS_LIST.map((group) => (
                <div key={group.id} className="sm-list-row">
                  <span className="sm-group-badge" style={{ backgroundColor: group.bg }}>
                    {group.badge}
                  </span>
                  <div className="sm-row-text">
                    <p className="sm-row-title">{group.name}</p>
                    <p className="sm-row-sub">{group.preview}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </section>
      </main>
    </div>
  )
}

export default SuperAdminDashboard
