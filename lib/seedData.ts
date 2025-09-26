import { ApiTimesheet } from './api'

export interface SeedTask {
  taskName: string
  projectName: string
  workType: string
  taskDescription: string
  hours: number
  date: string
}

export const projectNames = [
  'Homepage Development',
  'Mobile App Development',
  'E-commerce Platform',
  'API Development',
  'Database Design',
  'User Authentication System',
  'Payment Gateway Integration',
  'Admin Dashboard',
  'Customer Portal',
  'Inventory Management'
]

export const workTypes = [
  'Bug fixes',
  'Feature Development',
  'Code Review',
  'Testing',
  'Documentation',
  'Meeting'
]

export const taskDescriptions = {
  'Bug fixes': [
    'Fixed responsive layout issues on mobile devices',
    'Resolved cross-browser compatibility problems',
    'Fixed memory leaks in JavaScript components',
    'Corrected validation errors in forms',
    'Fixed authentication token expiration issues',
    'Resolved database connection timeouts'
  ],
  'Feature Development': [
    'Implemented new user registration flow',
    'Added real-time notifications system',
    'Created advanced search functionality',
    'Built file upload with progress tracking',
    'Developed user profile management',
    'Implemented dark mode toggle'
  ],
  'Code Review': [
    'Reviewed pull requests for security vulnerabilities',
    'Conducted architecture review for new modules',
    'Reviewed and optimized database queries',
    'Code quality assessment for junior developers',
    'Security audit of authentication system',
    'Performance review of API endpoints'
  ],
  'Testing': [
    'Performed comprehensive unit testing',
    'Conducted integration testing for APIs',
    'User acceptance testing with stakeholders',
    'Load testing for high traffic scenarios',
    'Cross-browser testing on multiple devices',
    'Security penetration testing'
  ],
  'Documentation': [
    'Updated API documentation with latest changes',
    'Created user guide for new features',
    'Documented deployment procedures',
    'Updated technical specifications',
    'Created troubleshooting guide',
    'Wrote onboarding documentation for new team members'
  ],
  'Meeting': [
    'Daily standup meeting with development team',
    'Client requirements gathering session',
    'Sprint planning and retrospective meeting',
    'Technical architecture discussion',
    'Code review session with senior developers',
    'Project milestone review meeting'
  ]
}

export function generateSampleTimesheets(userId: string, count: number = 40): Partial<ApiTimesheet>[] {
  const timesheets: Partial<ApiTimesheet>[] = []
  const currentDate = new Date()

  // Define status distribution for better randomization
  const statusTypes: ('COMPLETED' | 'INCOMPLETE' | 'MISSING')[] = ['COMPLETED', 'INCOMPLETE', 'MISSING']

  for (let i = 0; i < count; i++) {
    // Calculate week dates (going backwards from current week)
    const weekOffset = i
    const weekStart = new Date(currentDate)
    weekStart.setDate(currentDate.getDate() - (currentDate.getDay() - 1) - (weekOffset * 7))

    const weekEnd = new Date(weekStart)
    weekEnd.setDate(weekStart.getDate() + 6)

    const year = weekStart.getFullYear()
    const weekNumber = getWeekNumber(weekStart)

    // Randomly choose a status first to ensure better distribution
    const randomStatus = statusTypes[Math.floor(Math.random() * statusTypes.length)]
    
    // Generate tasks based on the chosen status
    const tasks = generateTasksForWeekWithStatus(weekStart, weekEnd, randomStatus)
    const totalHours = tasks.reduce((sum, task) => sum + task.hours, 0)

    timesheets.push({
      userId,
      weekStartDate: weekStart.toISOString().split('T')[0],
      weekEndDate: weekEnd.toISOString().split('T')[0],
      weekNumber,
      year,
      status: randomStatus,
      tasks,
      totalHours
    })
  }

  return timesheets
}

function generateTasksForWeekWithStatus(weekStart: Date, weekEnd: Date, targetStatus: 'COMPLETED' | 'INCOMPLETE' | 'MISSING'): SeedTask[] {
  const tasks: SeedTask[] = []
  const workDays = 5 // Monday to Friday

  let targetWeekHours: number

  // Set target hours based on desired status
  switch (targetStatus) {
    case 'MISSING':
      targetWeekHours = 0
      break
    case 'INCOMPLETE':
      // Random hours between 1-39
      targetWeekHours = Math.floor(Math.random() * 39) + 1
      break
    case 'COMPLETED':
      // Random hours between 40-50
      targetWeekHours = Math.floor(Math.random() * 11) + 40
      break
    default:
      targetWeekHours = 0
  }

  if (targetWeekHours === 0) {
    return tasks // Return empty array for MISSING status
  }

  // Distribute hours across work days
  const hoursPerDay = Math.floor(targetWeekHours / workDays)
  const remainingHours = targetWeekHours % workDays

  for (let day = 0; day < workDays; day++) {
    const currentDate = new Date(weekStart)
    currentDate.setDate(weekStart.getDate() + day)

    let dayHours = hoursPerDay
    if (day < remainingHours) {
      dayHours += 1 // Distribute remaining hours to first few days
    }

    if (dayHours > 0) {
      // Generate 1-3 tasks for this day
      const tasksPerDay = Math.min(Math.floor(Math.random() * 3) + 1, Math.ceil(dayHours / 2))
      const baseHoursPerTask = Math.floor(dayHours / tasksPerDay)
      let remainingDayHours = dayHours

      for (let taskIndex = 0; taskIndex < tasksPerDay; taskIndex++) {
        let taskHours = baseHoursPerTask

        // Add remaining hours to last task
        if (taskIndex === tasksPerDay - 1) {
          taskHours = remainingDayHours
        } else {
          remainingDayHours -= taskHours
        }

        if (taskHours > 0) {
          const projectName = projectNames[Math.floor(Math.random() * projectNames.length)]
          const workType = workTypes[Math.floor(Math.random() * workTypes.length)]
          const descriptions = taskDescriptions[workType as keyof typeof taskDescriptions]
          const taskDescription = descriptions[Math.floor(Math.random() * descriptions.length)]

          tasks.push({
            taskName: `${projectName} - ${workType}`,
            projectName,
            workType,
            taskDescription,
            hours: taskHours,
            date: currentDate.toISOString().split('T')[0]
          })
        }
      }
    }
  }

  return tasks
}

function generateTasksForWeek(weekStart: Date, weekEnd: Date): SeedTask[] {
  const tasks: SeedTask[] = []
  const workDays = 5 // Monday to Friday

  // Randomly decide how many hours to work this week (0-50)
  const targetWeekHours = Math.floor(Math.random() * 51)

  if (targetWeekHours === 0) {
    return tasks // Return empty array for MISSING status
  }

  // Distribute hours across work days
  const hoursPerDay = Math.floor(targetWeekHours / workDays)
  const remainingHours = targetWeekHours % workDays

  for (let day = 0; day < workDays; day++) {
    const currentDate = new Date(weekStart)
    currentDate.setDate(weekStart.getDate() + day)

    let dayHours = hoursPerDay
    if (day < remainingHours) {
      dayHours += 1 // Distribute remaining hours to first few days
    }

    if (dayHours > 0) {
      // Generate 1-3 tasks for this day
      const tasksPerDay = Math.min(Math.floor(Math.random() * 3) + 1, Math.ceil(dayHours / 2))
      const baseHoursPerTask = Math.floor(dayHours / tasksPerDay)
      let remainingDayHours = dayHours

      for (let taskIndex = 0; taskIndex < tasksPerDay; taskIndex++) {
        let taskHours = baseHoursPerTask

        // Add remaining hours to last task
        if (taskIndex === tasksPerDay - 1) {
          taskHours = remainingDayHours
        } else {
          remainingDayHours -= taskHours
        }

        if (taskHours > 0) {
          const projectName = projectNames[Math.floor(Math.random() * projectNames.length)]
          const workType = workTypes[Math.floor(Math.random() * workTypes.length)]
          const descriptions = taskDescriptions[workType as keyof typeof taskDescriptions]
          const taskDescription = descriptions[Math.floor(Math.random() * descriptions.length)]

          tasks.push({
            taskName: `${projectName} - ${workType}`,
            projectName,
            workType,
            taskDescription,
            hours: taskHours,
            date: currentDate.toISOString().split('T')[0]
          })
        }
      }
    }
  }

  return tasks
}

function getWeekNumber(date: Date): number {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()))
  const dayNum = d.getUTCDay() || 7
  d.setUTCDate(d.getUTCDate() + 4 - dayNum)
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1))
  return Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7)
}

export { getWeekNumber }