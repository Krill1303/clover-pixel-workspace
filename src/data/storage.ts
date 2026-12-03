import { INITIAL_MOCK_TASKS, type MockTask } from './mockData'

export const STORAGE_KEY = 'clover_workspace_v1'
export const MAX_DAILY_TASKS = 3
export const MAX_MONTHLY_RECHARGES = 2

export interface HabitItem {
  id: string
  title: string
  streakDays: number
  targetDays: number
  checkedToday: boolean
}

export interface WorkspaceState {
  version: 1
  tasks: MockTask[]
  cloverCount: number
  streakDays: number
  lastStreakDate: string | null
  rechargeMonth: string
  rechargesUsedThisMonth: number
  rechargedDate: string | null
  habits: HabitItem[]
}

export function getLocalDateKey(now = new Date()): string {
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function getLocalMonthKey(now = new Date()): string {
  return getLocalDateKey(now).slice(0, 7)
}

export const INITIAL_HABITS: HabitItem[] = [
  { id: 'h1', title: 'Uống đủ 2 lít nước lọc', streakDays: 12, targetDays: 14, checkedToday: false },
  { id: 'h2', title: 'Đọc 20 trang sách mỗi tối', streakDays: 7, targetDays: 10, checkedToday: false },
  { id: 'h3', title: 'Thiền tĩnh tâm 10 phút', streakDays: 5, targetDays: 7, checkedToday: true },
]

export function createDefaultState(now = new Date()): WorkspaceState {
  return {
    version: 1,
    tasks: INITIAL_MOCK_TASKS.map((t) => ({ ...t })),
    cloverCount: 24,
    streakDays: 7,
    lastStreakDate: null,
    rechargeMonth: getLocalMonthKey(now),
    rechargesUsedThisMonth: 0,
    rechargedDate: null,
    habits: INITIAL_HABITS.map((h) => ({ ...h })),
  }
}

export function normalizeState(raw: unknown, now = new Date()): WorkspaceState | null {
  if (!raw || typeof raw !== 'object') return null
  const obj = raw as Record<string, unknown>
  if (!Array.isArray(obj.tasks) || !Array.isArray(obj.habits)) return null

  const tasks: MockTask[] = obj.tasks
    .filter((t): t is Record<string, unknown> => Boolean(t && typeof t === 'object'))
    .slice(0, MAX_DAILY_TASKS)
    .map((t, idx) => ({
      id: typeof t.id === 'string' && t.id ? t.id : `t-${idx + 1}`,
      title: typeof t.title === 'string' && t.title.trim() ? t.title.trim() : 'Nhiệm vụ',
      category: typeof t.category === 'string' && t.category.trim() ? t.category.trim() : 'Cá nhân',
      done: Boolean(t.done),
      reward: typeof t.reward === 'number' && t.reward >= 1 && t.reward <= 5 ? Math.round(t.reward) : 1,
    }))

  const habits: HabitItem[] = obj.habits
    .filter((h): h is Record<string, unknown> => Boolean(h && typeof h === 'object'))
    .map((h, idx) => ({
      id: typeof h.id === 'string' && h.id ? h.id : `h-${idx + 1}`,
      title: typeof h.title === 'string' && h.title.trim() ? h.title.trim() : 'Thói quen',
      streakDays: typeof h.streakDays === 'number' && h.streakDays >= 0 ? Math.round(h.streakDays) : 0,
      targetDays: typeof h.targetDays === 'number' && h.targetDays >= 1 ? Math.round(h.targetDays) : 10,
      checkedToday: Boolean(h.checkedToday),
    }))

  const currentMonth = getLocalMonthKey(now)
  const storedMonth = typeof obj.rechargeMonth === 'string' ? obj.rechargeMonth : currentMonth
  const sameMonth = storedMonth === currentMonth

  return {
    version: 1,
    tasks,
    cloverCount: typeof obj.cloverCount === 'number' && obj.cloverCount >= 0 ? Math.round(obj.cloverCount) : 24,
    streakDays: typeof obj.streakDays === 'number' && obj.streakDays >= 0 ? Math.round(obj.streakDays) : 7,
    lastStreakDate: typeof obj.lastStreakDate === 'string' ? obj.lastStreakDate : null,
    rechargeMonth: currentMonth,
    rechargesUsedThisMonth:
      sameMonth && typeof obj.rechargesUsedThisMonth === 'number'
        ? Math.max(0, Math.min(MAX_MONTHLY_RECHARGES, Math.round(obj.rechargesUsedThisMonth)))
        : 0,
    rechargedDate: sameMonth && typeof obj.rechargedDate === 'string' ? obj.rechargedDate : null,
    habits,
  }
}

export function loadWorkspaceState(): WorkspaceState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return createDefaultState()
    const parsed = normalizeState(JSON.parse(raw))
    return parsed ?? createDefaultState()
  } catch {
    return createDefaultState()
  }
}

export function saveWorkspaceState(state: WorkspaceState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function toggleTaskInState(state: WorkspaceState, taskId: string, now = new Date()): WorkspaceState {
  const target = state.tasks.find((t) => t.id === taskId)
  if (!target) return state

  const nextDone = !target.done
  const nextTasks = state.tasks.map((t) => (t.id === taskId ? { ...t, done: nextDone } : t))
  const nextCloverCount = Math.max(0, state.cloverCount + (nextDone ? target.reward : -target.reward))

  const today = getLocalDateKey(now)
  let nextStreakDays = state.streakDays
  let nextLastStreakDate = state.lastStreakDate

  if (nextDone && state.lastStreakDate !== today) {
    nextStreakDays = state.streakDays + 1
    nextLastStreakDate = today
  } else if (!nextDone && state.lastStreakDate === today && nextTasks.every((t) => !t.done)) {
    // Revert today's streak bump if every task is unchecked again
    nextStreakDays = Math.max(0, state.streakDays - 1)
    nextLastStreakDate = null
  }

  return {
    ...state,
    tasks: nextTasks,
    cloverCount: nextCloverCount,
    streakDays: nextStreakDays,
    lastStreakDate: nextLastStreakDate,
  }
}

export function activateRechargeInState(
  state: WorkspaceState,
  now = new Date(),
): { next: WorkspaceState; message: string; ok: boolean } {
  const today = getLocalDateKey(now)
  const month = getLocalMonthKey(now)
  const used = state.rechargeMonth === month ? state.rechargesUsedThisMonth : 0
  const alreadyToday = state.rechargeMonth === month && state.rechargedDate === today

  if (alreadyToday) {
    return {
      next: state,
      ok: false,
      message: `Hôm nay bạn đã bật Sạc pin giữ Streak rồi (còn ${MAX_MONTHLY_RECHARGES - used}/${MAX_MONTHLY_RECHARGES} lần tháng này).`,
    }
  }

  if (used >= MAX_MONTHLY_RECHARGES) {
    return {
      next: state,
      ok: false,
      message: `Bạn đã dùng hết ${MAX_MONTHLY_RECHARGES}/${MAX_MONTHLY_RECHARGES} lần sạc pin trong tháng này.`,
    }
  }

  const nextUsed = used + 1
  const remaining = MAX_MONTHLY_RECHARGES - nextUsed
  return {
    next: {
      ...state,
      rechargeMonth: month,
      rechargesUsedThisMonth: nextUsed,
      rechargedDate: today,
    },
    ok: true,
    message: `Đã bật Sạc pin nghỉ ngơi hôm nay — chuỗi Streak ${state.streakDays} ngày được bảo vệ! (Còn ${remaining}/${MAX_MONTHLY_RECHARGES} lần tháng này)`,
  }
}

export function toggleHabitInState(state: WorkspaceState, habitId: string): WorkspaceState {
  return {
    ...state,
    habits: state.habits.map((h) => {
      if (h.id !== habitId) return h
      const nextChecked = !h.checkedToday
      return {
        ...h,
        checkedToday: nextChecked,
        streakDays: Math.max(0, h.streakDays + (nextChecked ? 1 : -1)),
      }
    }),
  }
}
