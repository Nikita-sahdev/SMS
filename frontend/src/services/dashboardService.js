import apiClient from './authService'

// Temporary mock data used ONLY for UI preview until backend endpoints exist.
const MOCK_SCHOOLS = [
  {
    id: 1,
    name: 'Alaga International Academy',
    registrationId: 'SCH-2026-001',
    principalName: 'Dr. Meera Nair',
    totalStudents: 1240,
    totalTeachers: 68,
    status: 'Active',
    email: 'principal@alagainternational.edu',
    city: 'Bengaluru',
  },
  {
    id: 2,
    name: 'Sunrise Public High School',
    registrationId: 'SCH-2026-002',
    principalName: 'Rajesh Kulkarni',
    totalStudents: 980,
    totalTeachers: 52,
    status: 'Active',
    email: 'office@sunrisepublic.edu',
    city: 'Pune',
  },
  {
    id: 3,
    name: 'Green Valley Montessori',
    registrationId: 'SCH-2026-003',
    principalName: 'Ananya Chatterjee',
    totalStudents: 640,
    totalTeachers: 38,
    status: 'Active',
    email: 'admin@greenvalleymontessori.edu',
    city: 'Kolkata',
  },
  {
    id: 4,
    name: 'Lotus Heritage Convent',
    registrationId: 'SCH-2026-004',
    principalName: 'Vikramaditya Rao',
    totalStudents: 810,
    totalTeachers: 45,
    status: 'Inactive',
    email: 'contact@lotusheritage.edu',
    city: 'Hyderabad',
  },
  {
    id: 5,
    name: 'Silver Oak Modern School',
    registrationId: 'SCH-2026-005',
    principalName: 'Priya Deshmukh',
    totalStudents: 1120,
    totalTeachers: 61,
    status: 'Active',
    email: 'desk@silveroakmodern.edu',
    city: 'Mumbai',
  },
  {
    id: 6,
    name: 'Harmony Scholars Institute',
    registrationId: 'SCH-2026-006',
    principalName: 'Sandeep Verma',
    totalStudents: 530,
    totalTeachers: 31,
    status: 'Inactive',
    email: 'info@harmonyscholars.edu',
    city: 'Jaipur',
  },
  {
    id: 7,
    name: 'Crescent Horizon Academy',
    registrationId: 'SCH-2026-007',
    principalName: 'Farah Siddiqui',
    totalStudents: 895,
    totalTeachers: 49,
    status: 'Active',
    email: 'hello@crescenthorizon.edu',
    city: 'Lucknow',
  },
]

const MOCK_ACTIVITIES = [
  {
    id: 'act-1',
    title: 'New school registered',
    description: 'Crescent Horizon Academy (SCH-2026-007) joined the platform.',
    time: '10 mins ago',
    icon: 'bi-building-add',
    tone: 'purple',
  },
  {
    id: 'act-2',
    title: 'Principal account created',
    description: 'Account provisioned for Dr. Meera Nair at Alaga International Academy.',
    time: '45 mins ago',
    icon: 'bi-person-badge',
    tone: 'teal',
  },
  {
    id: 'act-3',
    title: 'School activated',
    description: 'Silver Oak Modern School status changed to Active.',
    time: '2 hours ago',
    icon: 'bi-check-circle',
    tone: 'success',
  },
  {
    id: 'act-4',
    title: 'School details updated',
    description: 'Updated teacher count and contact records for Sunrise Public High School.',
    time: 'Yesterday',
    icon: 'bi-pencil-square',
    tone: 'lavender',
  },
]

const MOCK_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'New school approval request',
    time: '5m ago',
    icon: 'bi-buildings',
  },
  {
    id: 'notif-2',
    title: 'Principal profile verified',
    time: '1h ago',
    icon: 'bi-person-check',
  },
  {
    id: 'notif-3',
    title: 'Monthly analytics summary ready',
    time: '3h ago',
    icon: 'bi-graph-up-arrow',
  },
]

const MOCK_REGISTRATION_TREND = {
  labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  counts: [2, 3, 4, 5, 6, 7],
}

/**
 * PENDING BACKEND ENDPOINT:
 * Replace this mock return with `apiClient.get('<your-dashboard-stats-endpoint>')`
 * once the Django REST Framework dashboard statistics endpoint is ready.
 */
export async function fetchDashboardStats() {
  return {
    isMockPreview: true,
    trends: {
      totalSchools: null,
      activeSchools: null,
      totalStudents: null,
      totalTeachers: null,
    },
    registrationTrend: MOCK_REGISTRATION_TREND,
  }
}

/**
 * PENDING BACKEND ENDPOINT:
 * Replace this mock return with `apiClient.get('<your-schools-list-endpoint>')`
 * once the Django REST Framework schools endpoint is ready.
 */
export async function fetchSchools() {
  return {
    isMockPreview: true,
    schools: MOCK_SCHOOLS,
  }
}

/**
 * PENDING BACKEND ENDPOINT:
 * Replace this mock return with `apiClient.get('<your-activities-endpoint>')`
 * once the Django REST Framework recent activities endpoint is ready.
 */
export async function fetchRecentActivities() {
  return {
    isMockPreview: true,
    activities: MOCK_ACTIVITIES,
    notifications: MOCK_NOTIFICATIONS,
  }
}

export { apiClient }

