import { useCallback, useEffect, useRef, useState } from 'react'
import { CloverGardenBanner } from './components/CloverGardenBanner'
import { BellIcon, CloverIcon } from './components/PixelIcons'
import { PixelBadge, PixelButton, PixelCard, PixelProgress } from './components/PixelUI'
import {
  CalendarView,
  DashboardView,
  FinanceView,
  HoroscopeView,
  TasksView,
} from './components/TabViews'
import { MOCK_NOTIFICATIONS, TABS, type TabId } from './data/mockData'
import {
  MAX_DAILY_TASKS,
  activateRechargeInState,
  getLocalDateKey,
  getLocalMonthKey,
  loadWorkspaceState,
  normalizeState,
  saveWorkspaceState,
  toggleHabitInState,
  toggleTaskInState,
  type WorkspaceState,
} from './data/storage'

const COZY_ASSETS_PREVIEW = [
  { file: 'clover-sprite.png', label: 'Cỏ 4 lá 32px' },
  { file: 'icon-energy.png', label: 'Năng lượng' },
  { file: 'icon-plus.png', label: 'Thêm mới' },
  { file: 'icon-close.png', label: 'Đóng' },
  { file: 'icon-heart.png', label: 'Tình cảm' },
  { file: 'icon-alert.png', label: 'Thông báo' },
  { file: 'checkbox-checked.png', label: 'Đã tick' },
  { file: 'checkbox-unchecked.png', label: 'Chưa tick' },
  { file: 'arrow-left.png', label: 'Quay lại' },
  { file: 'slot-default.png', label: 'Ô vườn' },
  { file: 'slot-selected.png', label: 'Ô chọn' },
  { file: 'note-banner.png', label: 'Ghi chú' },
  { file: 'pill-button.png', label: 'Nút pill' },
]

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('dashboard')
  const [notifOpen, setNotifOpen] = useState(false)
  const [kitOpen, setKitOpen] = useState(false)
  const [state, setState] = useState<WorkspaceState>(() => loadWorkspaceState())
  const [toast, setToast] = useState<string | null>(null)

  const notifRef = useRef<HTMLDivElement>(null)
  const importInputRef = useRef<HTMLInputElement>(null)

  const unreadCount = MOCK_NOTIFICATIONS.filter((n) => n.unread).length
  const todayKey = getLocalDateKey()
  const monthKey = getLocalMonthKey()
  const rechargesUsed = state.rechargeMonth === monthKey ? state.rechargesUsedThisMonth : 0
  const rechargedToday = state.rechargeMonth === monthKey && state.rechargedDate === todayKey

  // Persist every change automatically to localStorage
  useEffect(() => {
    saveWorkspaceState(state)
  }, [state])

  // Auto-dismiss gentle toast after 4.5s
  useEffect(() => {
    if (!toast) return
    const t = window.setTimeout(() => setToast(null), 4500)
    return () => window.clearTimeout(t)
  }, [toast])

  const showToast = useCallback((msg: string) => setToast(msg), [])

  const handleToggleTask = (id: string) => {
    setState((prev) => toggleTaskInState(prev, id))
  }

  const handleAddTask = (draft: { title: string; category: string; reward: number }) => {
    setState((prev) => {
      if (prev.tasks.length >= MAX_DAILY_TASKS) return prev
      const newTask = {
        id: `t-${Date.now()}`,
        title: draft.title,
        category: draft.category,
        done: false,
        reward: draft.reward,
      }
      return { ...prev, tasks: [...prev.tasks, newTask] }
    })
    showToast('Đã thêm nhiệm vụ mới cho hôm nay!')
  }

  const handleUpdateTask = (
    id: string,
    draft: { title: string; category: string; reward: number },
  ) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => (t.id === id ? { ...t, ...draft } : t)),
    }))
    showToast('Đã cập nhật nhiệm vụ.')
  }

  const handleDeleteTask = (id: string) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => t.id !== id),
    }))
    showToast('Đã xóa nhiệm vụ khỏi danh sách hôm nay.')
  }

  const handleToggleHabit = (id: string) => {
    setState((prev) => toggleHabitInState(prev, id))
  }

  const handleRecharge = () => {
    const result = activateRechargeInState(state)
    if (result.ok) {
      setState(result.next)
    }
    showToast(result.message)
  }

  const handleExportJson = () => {
    const json = JSON.stringify(state, null, 2)
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `clover-workspace-${getLocalDateKey()}.json`
    a.click()
    URL.revokeObjectURL(url)
    showToast('Đã xuất file sao lưu JSON!')
  }

  const handleImportJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    try {
      const text = await file.text()
      const parsed = normalizeState(JSON.parse(text))
      if (!parsed) {
        showToast('File JSON không đúng định dạng Clover Workspace.')
        return
      }
      setState(parsed)
      showToast('Đã khôi phục dữ liệu từ file JSON thành công!')
    } catch {
      showToast('Không thể đọc file JSON. Vui lòng kiểm tra lại file.')
    }
  }

  useEffect(() => {
    if (!notifOpen && !kitOpen) return
    const handleClickOutside = (e: MouseEvent) => {
      if (notifOpen && notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false)
      }
    }
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setNotifOpen(false)
        setKitOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [notifOpen, kitOpen])

  return (
    <div className="flex min-h-screen flex-col">
      {/* Top Cozy Header */}
      <header className="sticky top-0 z-30 border-b-2 border-clover-border bg-clover-card/95 shadow-[0_3px_0_rgba(27,67,50,0.12)] backdrop-blur-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          {/* Left: Brand Name + Crisp 4-Leaf Clover inside Cozy Slot */}
          <button
            type="button"
            onClick={() => setActiveTab('dashboard')}
            className="flex min-w-0 cursor-pointer items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clover-border"
          >
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center bg-contain bg-center bg-no-repeat"
              style={{ backgroundImage: "url('/assets/clover-cozy/slot-selected.png')" }}
            >
              <CloverIcon size={24} />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-display text-lg font-bold leading-tight text-clover-ink sm:text-xl">
                Tôn Thất Trung Hiếu
              </span>
              <span className="block text-xs font-medium text-clover-muted">
                Clover Cozy Workspace
              </span>
            </span>
          </button>

          {/* Right: Notification Bell Popover */}
          <div ref={notifRef} className="relative z-50 order-2 lg:order-3">
            <PixelButton
              variant={notifOpen ? 'active' : 'secondary'}
              size="sm"
              aria-label={`Thông báo (${unreadCount} chưa đọc)`}
              aria-expanded={notifOpen}
              aria-haspopup="dialog"
              onClick={() => setNotifOpen((prev) => !prev)}
              className="relative min-h-[42px] min-w-[46px] px-3"
            >
              <BellIcon size={18} />
              <span className="sr-only">Thông báo</span>
              <span className="absolute -top-2 -right-2 flex h-5 min-w-[20px] items-center justify-center rounded-full border-2 border-clover-border bg-clover-sun px-1 font-display text-xs font-bold leading-none text-clover-border">
                {unreadCount}
              </span>
            </PixelButton>

            {notifOpen && (
              <div
                role="dialog"
                aria-label="Danh sách thông báo"
                className="pixel-panel absolute right-0 z-50 mt-2.5 w-80 max-w-[calc(100vw-2rem)] p-0"
              >
                <div className="flex items-center justify-between border-b-2 border-clover-border bg-clover-header px-3.5 py-2">
                  <span className="flex items-center gap-2 font-display text-base font-bold text-clover-ink">
                    <img
                      src="/assets/clover-cozy/icon-alert.png"
                      alt=""
                      aria-hidden="true"
                      className="h-5 w-5 object-contain"
                    />
                    Thông báo
                  </span>
                  <PixelBadge tone="sun">{unreadCount} mới</PixelBadge>
                </div>
                <ul className="space-y-2 p-3">
                  {MOCK_NOTIFICATIONS.map((item) => (
                    <li
                      key={item.id}
                      className={`rounded-lg border-2 p-2.5 text-xs ${
                        item.unread
                          ? 'border-clover-border/35 bg-clover-surface'
                          : 'border-clover-border/15 bg-clover-card'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-clover-ink">{item.title}</span>
                        <span className="shrink-0 text-[11px] text-clover-muted">{item.time}</span>
                      </div>
                      <p className="mt-1 leading-snug text-clover-muted">{item.body}</p>
                    </li>
                  ))}
                </ul>
                <div className="flex justify-end border-t-2 border-clover-border/15 px-3 py-2">
                  <PixelButton variant="ghost" size="sm" onClick={() => setNotifOpen(false)}>
                    <img
                      src="/assets/clover-cozy/icon-close.png"
                      alt=""
                      aria-hidden="true"
                      className="h-4 w-4 object-contain"
                    />
                    Đóng
                  </PixelButton>
                </div>
              </div>
            )}
          </div>

          {/* Center: 5 Tab Buttons */}
          <nav
            aria-label="Điều hướng chính"
            className="order-3 flex w-full flex-wrap items-center justify-center gap-2 border-t-2 border-clover-border/15 pt-2.5 lg:order-2 lg:w-auto lg:border-t-0 lg:pt-0"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id
              return (
                <PixelButton
                  key={tab.id}
                  variant={isActive ? 'active' : 'secondary'}
                  size="sm"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </PixelButton>
              )
            })}
          </nav>
        </div>
      </header>

      {/* Gentle Status Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-4 z-50 flex max-w-md items-center gap-2.5 rounded-xl border-2 border-clover-border bg-clover-card px-4 py-3 text-sm font-semibold text-clover-ink pixel-shadow"
        >
          <CloverIcon size={20} />
          <span className="flex-1">{toast}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Đóng thông báo"
            className="cursor-pointer p-0.5"
          >
            <img
              src="/assets/clover-cozy/icon-close.png"
              alt=""
              className="h-4 w-4 object-contain"
            />
          </button>
        </div>
      )}

      {/* Cozy Mini Clover Garden Strip right below Header */}
      <CloverGardenBanner
        cloverCount={state.cloverCount}
        streakDays={state.streakDays}
        rechargedToday={rechargedToday}
        rechargesUsed={rechargesUsed}
        onRecharge={handleRecharge}
      />

      {/* Main Content */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
        {activeTab === 'dashboard' && (
          <DashboardView
            onSelectTab={setActiveTab}
            tasks={state.tasks}
            onToggleTask={handleToggleTask}
            cloverCount={state.cloverCount}
            streakDays={state.streakDays}
          />
        )}
        {activeTab === 'finance' && <FinanceView onBack={() => setActiveTab('dashboard')} />}
        {activeTab === 'calendar' && <CalendarView onBack={() => setActiveTab('dashboard')} />}
        {activeTab === 'tasks' && (
          <TasksView
            onBack={() => setActiveTab('dashboard')}
            tasks={state.tasks}
            habits={state.habits}
            cloverCount={state.cloverCount}
            rechargedToday={rechargedToday}
            onToggleTask={handleToggleTask}
            onAddTask={handleAddTask}
            onUpdateTask={handleUpdateTask}
            onDeleteTask={handleDeleteTask}
            onToggleHabit={handleToggleHabit}
            onNotify={showToast}
          />
        )}
        {activeTab === 'horoscope' && <HoroscopeView onBack={() => setActiveTab('dashboard')} />}
      </main>

      {/* Clean Footer with Export/Import JSON + UI Kit Modal Trigger */}
      <footer className="border-t-2 border-clover-border bg-clover-card/95">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs text-clover-muted sm:px-6">
          <span className="flex items-center gap-2 font-medium text-clover-ink">
            <CloverIcon size={16} />
            Clover Cozy Workspace — Tự động lưu localStorage
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <PixelButton variant="secondary" size="sm" onClick={handleExportJson}>
              Export JSON
            </PixelButton>
            <PixelButton
              variant="secondary"
              size="sm"
              onClick={() => importInputRef.current?.click()}
            >
              Import JSON
            </PixelButton>
            <input
              ref={importInputRef}
              type="file"
              accept="application/json,.json"
              aria-label="Nhập file sao lưu JSON"
              onChange={handleImportJson}
              className="hidden"
            />
            <PixelButton
              variant="secondary"
              size="sm"
              onClick={() => setKitOpen(true)}
              style={{
                backgroundImage: "url('/assets/clover-cozy/pill-button.png')",
                backgroundSize: '100% 100%',
              }}
              className="border-0 px-4 shadow-none"
            >
              UI Kit
            </PixelButton>
            <span className="font-display text-xs font-bold text-clover-border">v2.3</span>
          </div>
        </div>
      </footer>

      {/* UI Kit & Recolored Assets Modal */}
      {kitOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B4332]/50 p-4 backdrop-blur-[2px]"
          onClick={() => setKitOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="UI Kit & Bộ Asset Cozy Xanh Lá Pastel"
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <PixelCard
              headerTitle="UI Kit & Bộ Asset Cozy Xanh Lá Pastel"
              headerIcon={<CloverIcon size={20} />}
              headerTone="mint"
              headerRight={
                <PixelButton variant="secondary" size="sm" onClick={() => setKitOpen(false)}>
                  <img
                    src="/assets/clover-cozy/icon-close.png"
                    alt=""
                    aria-hidden="true"
                    className="h-4 w-4 object-contain"
                  />
                  Đóng
                </PixelButton>
              }
            >
              <div className="space-y-5">
                <div>
                  <p className="mb-2.5 font-display text-xs font-bold uppercase text-clover-muted">
                    Bộ Asset PNG xanh lá pastel (/assets/clover-cozy/)
                  </p>
                  <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                    {COZY_ASSETS_PREVIEW.map((asset) => (
                      <div
                        key={asset.file}
                        className="flex flex-col items-center gap-1.5 rounded-lg border-2 border-clover-border/25 bg-clover-surface p-2 text-center"
                      >
                        <img
                          src={`/assets/clover-cozy/${asset.file}`}
                          alt={asset.label}
                          className="h-9 w-9 object-contain"
                        />
                        <span className="text-[11px] font-medium text-clover-ink">
                          {asset.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <p className="mb-2 font-display text-xs font-bold uppercase text-clover-muted">
                      Buttons
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <PixelButton variant="primary" size="sm">Primary</PixelButton>
                      <PixelButton variant="secondary" size="sm">Secondary</PixelButton>
                      <PixelButton variant="sun" size="sm">Sun</PixelButton>
                      <PixelButton variant="coral" size="sm">Coral</PixelButton>
                      <PixelButton variant="active" size="sm">Active</PixelButton>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="font-display text-xs font-bold uppercase text-clover-muted">
                      Progress Bars
                    </p>
                    <PixelProgress value={82} label="Cỏ 4 lá" tone="green" />
                    <PixelProgress value={64} label="Hạn mức" tone="sun" />
                  </div>
                </div>
              </div>
            </PixelCard>
          </div>
        </div>
      )}
    </div>
  )
}
