import { useEffect, useState } from 'react'
import {
  CalendarIcon,
  CheckListIcon,
  CloverIcon,
  CoinIcon,
  FlameIcon,
  MascotBunnyIcon,
  SparkleIcon,
  TimerIcon,
} from './PixelIcons'
import { PixelBadge, PixelButton, PixelCard, PixelProgress } from './PixelUI'
import {
  FINANCE_CATEGORIES,
  MOCK_BUDGETS,
  MOCK_CALENDAR_DAYS,
  MOCK_EVENTS,
  MOCK_HOROSCOPE_MODES,
  MOCK_HOROSCOPE_PROFILE,
  MOCK_MINI_WEEK,
  MOCK_QUICK_NOTES,
  MOCK_THREE_JARS,
  MOCK_TRANSACTIONS,
  MOCK_WEEKLY_STATS,
  type MockTask,
  type TabId,
} from '../data/mockData'
import { MAX_DAILY_TASKS, type HabitItem } from '../data/storage'

function TabHeader({
  title,
  subtitle,
  icon,
  onBack,
  actions,
}: {
  title: string
  subtitle: string
  icon: React.ReactNode
  onBack: () => void
  actions?: React.ReactNode
}) {
  return (
    <div className="mb-5 flex flex-col gap-3 rounded-xl border-2 border-clover-border bg-clover-card/95 p-3.5 pixel-shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center bg-contain bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/assets/clover-cozy/slot-selected.png')" }}
        >
          {icon}
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold leading-tight text-clover-ink">{title}</h1>
          <p className="mt-0.5 text-sm text-clover-muted">{subtitle}</p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {actions}
        <PixelButton variant="secondary" size="sm" onClick={onBack}>
          <img
            src="/assets/clover-cozy/arrow-left.png"
            alt=""
            aria-hidden="true"
            className="h-4 w-4 object-contain"
          />
          Quay lại Dashboard
        </PixelButton>
      </div>
    </div>
  )
}

/* ==========================================================================
   1. DASHBOARD VIEW
   ========================================================================== */
export function DashboardView({
  onSelectTab,
  tasks,
  onToggleTask,
  cloverCount,
  streakDays,
}: {
  onSelectTab: (tab: TabId) => void
  tasks: MockTask[]
  onToggleTask: (id: string) => void
  cloverCount: number
  streakDays: number
}) {
  const doneCount = tasks.filter((t) => t.done).length
  const todayHoroscope = MOCK_HOROSCOPE_MODES.today

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {/* Card 1: Lịch & Sự kiện -> click opens Lịch */}
      <PixelCard
        interactive
        onClick={() => onSelectTab('calendar')}
        aria-label="Mở tab Lịch và Sự kiện"
        headerTitle="Lịch & Sự kiện"
        headerIcon={<CalendarIcon size={20} className="text-clover-border" />}
        headerRight={<PixelBadge tone="sun">3 mục hôm nay</PixelBadge>}
        showCornerClover
      >
        <div className="mb-4 grid grid-cols-7 gap-1.5 rounded-lg border-2 border-clover-border/30 bg-clover-surface p-2 text-center">
          {MOCK_MINI_WEEK.map((d) => (
            <div
              key={d.label}
              className={`flex flex-col items-center justify-center rounded-md border-2 py-1.5 ${
                d.isToday
                  ? 'border-clover-border bg-clover-sun text-clover-border pixel-shadow-sm'
                  : 'border-clover-border/15 bg-clover-card text-clover-ink'
              }`}
            >
              <span className="text-[11px] font-semibold text-clover-muted">{d.label}</span>
              <span className="font-display text-base font-bold leading-tight">{d.day}</span>
              <span
                aria-hidden="true"
                className={`mt-0.5 h-1.5 w-1.5 rounded-full ${
                  d.hasEvent ? (d.isToday ? 'bg-clover-border' : 'bg-clover-accent-bright') : 'bg-transparent'
                }`}
              />
            </div>
          ))}
        </div>

        <ul className="space-y-2">
          {MOCK_EVENTS.slice(0, 3).map((ev) => (
            <li
              key={ev.id}
              className="flex items-center justify-between gap-3 rounded-lg border-2 border-clover-border/20 bg-clover-surface px-3 py-2 text-sm"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="rounded border-2 border-clover-border bg-clover-card px-1.5 py-0.5 font-display text-xs font-bold text-clover-border">
                  {ev.time}
                </span>
                <span className="truncate font-medium text-clover-ink">{ev.title}</span>
              </div>
              <PixelBadge tone={ev.status === 'Xong' ? 'neutral' : 'soft'}>{ev.status}</PixelBadge>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-right text-xs font-semibold text-clover-accent-deep">
          Mở lịch Dương / Âm đầy đủ →
        </p>
      </PixelCard>

      {/* Card 2: Tài chính cá nhân -> click opens Tài chính */}
      <PixelCard
        interactive
        onClick={() => onSelectTab('finance')}
        aria-label="Mở tab Tài chính cá nhân"
        headerTitle="Tài chính cá nhân"
        headerIcon={<CoinIcon size={20} className="text-clover-border" />}
        headerRight={<PixelBadge tone="soft">Tháng 12</PixelBadge>}
        showCornerClover
      >
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3 rounded-lg border-2 border-clover-border/30 bg-clover-surface p-3.5">
          <div>
            <p className="text-xs font-medium text-clover-muted">Số dư khả dụng</p>
            <p className="mt-0.5 font-display text-3xl font-bold leading-none text-clover-ink">
              18.450.000đ
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-semibold">
            <span className="rounded-md border-2 border-clover-border bg-clover-header px-2.5 py-1 text-clover-ink">
              Thu: +12.500k
            </span>
            <span className="rounded-md border-2 border-clover-border bg-clover-coral/40 px-2.5 py-1 text-[#4A1717]">
              Chi: -4.820k
            </span>
          </div>
        </div>

        <div className="mb-3">
          <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-clover-muted">
            <span>Phân bổ 3 hũ tháng này</span>
            <span className="font-display text-sm text-clover-ink">Hạn mức: 245k/ngày</span>
          </div>
          <div className="flex h-5 w-full overflow-hidden rounded-md border-2 border-clover-border bg-clover-bg">
            <div className="h-full bg-clover-accent-bright" style={{ width: '52%' }} title="Thiết yếu 52%" />
            <div className="h-full border-x-2 border-clover-border bg-clover-sun" style={{ width: '32%' }} title="Tiết kiệm 32%" />
            <div className="h-full bg-clover-coral" style={{ width: '16%' }} title="Hưởng thụ 16%" />
          </div>
          <div className="mt-2 flex flex-wrap gap-3 text-xs font-medium text-clover-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-[2px] border border-clover-border bg-clover-accent-bright" />
              Thiết yếu 52%
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-[2px] border border-clover-border bg-clover-sun" />
              Tiết kiệm 32%
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-[2px] border border-clover-border bg-clover-coral" />
              Hưởng thụ 16%
            </span>
          </div>
        </div>

        <p className="mt-3 text-right text-xs font-semibold text-clover-accent-deep">
          Xem sổ thu chi & 3 hũ chi tiết →
        </p>
      </PixelCard>

      {/* Card 3: Nhiệm vụ hôm nay -> quick tick in place; click title/link to open Nhiệm vụ */}
      <PixelCard
        headerTitle={
          <button
            type="button"
            onClick={() => onSelectTab('tasks')}
            className="cursor-pointer text-left hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clover-border"
          >
            Nhiệm vụ hôm nay
          </button>
        }
        headerIcon={<CheckListIcon size={20} className="text-clover-border" />}
        headerRight={
          <div className="flex items-center gap-1.5">
            <PixelBadge tone="sun">
              <FlameIcon size={13} />
              {streakDays} ngày
            </PixelBadge>
            <PixelBadge tone="soft">
              <CloverIcon size={14} />
              {cloverCount} lá
            </PixelBadge>
          </div>
        }
      >
        <PixelProgress
          value={doneCount}
          max={Math.max(1, tasks.length)}
          label={`Tiến độ hôm nay (${doneCount}/${tasks.length} việc)`}
          className="mb-3.5"
        />
        <ul className="space-y-2">
          {tasks.map((task) => (
            <li key={task.id}>
              <button
                type="button"
                onClick={() => onToggleTask(task.id)}
                aria-pressed={task.done}
                className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg border-2 border-clover-border/20 bg-clover-surface px-3 py-2 text-left text-sm transition-colors hover:border-clover-border/50 hover:bg-clover-header/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clover-border"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <img
                    src={
                      task.done
                        ? '/assets/clover-cozy/checkbox-checked.png'
                        : '/assets/clover-cozy/checkbox-unchecked.png'
                    }
                    alt=""
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 object-contain"
                  />
                  <span
                    className={`truncate ${
                      task.done ? 'text-clover-muted line-through' : 'font-medium text-clover-ink'
                    }`}
                  >
                    {task.title}
                  </span>
                </div>
                <PixelBadge tone="soft">
                  <CloverIcon size={14} />+{task.reward} lá
                </PixelBadge>
              </button>
            </li>
          ))}
          {tasks.length === 0 && (
            <li className="rounded-lg border-2 border-dashed border-clover-border/30 bg-clover-surface p-3 text-center text-xs text-clover-muted">
              Chưa có nhiệm vụ nào hôm nay. Mở tab Nhiệm vụ để tạo mới!
            </li>
          )}
        </ul>
        <div className="mt-3 flex justify-end">
          <button
            type="button"
            onClick={() => onSelectTab('tasks')}
            className="cursor-pointer text-xs font-semibold text-clover-accent-deep hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clover-border"
          >
            Xem chi tiết & chạy timer 5m →
          </button>
        </div>
      </PixelCard>

      {/* Card 4: Dự báo Tử vi hôm nay -> click opens Tử vi */}
      <PixelCard
        interactive
        onClick={() => onSelectTab('horoscope')}
        aria-label="Mở tab Dự báo Tử vi hôm nay"
        headerTitle="Dự báo Tử vi hôm nay"
        headerIcon={<SparkleIcon size={20} className="text-clover-border" />}
        headerTone="sun"
        headerRight={<PixelBadge tone="dark">Quý Mùi</PixelBadge>}
        showCornerClover
        bodyClassName="flex flex-col justify-between"
      >
        <div>
          <blockquote className="rounded-r-lg border-l-4 border-clover-accent-bright bg-clover-surface p-3.5 text-sm leading-relaxed text-clover-ink">
            “{todayHoroscope.summary}”
          </blockquote>

          <div className="mt-3.5 grid grid-cols-2 gap-2.5">
            {todayHoroscope.details.map((d) => (
              <div
                key={d.key}
                className="flex items-center justify-between rounded-lg border-2 border-clover-border/20 bg-clover-surface px-3 py-1.5 text-sm"
              >
                <span className="font-medium text-clover-ink">{d.title}</span>
                <span className="font-display font-bold text-clover-accent-deep">{d.score}%</span>
              </div>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            <PixelBadge tone="soft">Màu hợp: {todayHoroscope.luckyColor}</PixelBadge>
            <PixelBadge tone="sun">Số may: {todayHoroscope.luckyNumber}</PixelBadge>
          </div>
        </div>
        <p className="mt-3 text-right text-xs font-semibold text-clover-accent-deep">
          Xem luận giải Ngày & Tháng 12 →
        </p>
      </PixelCard>
    </div>
  )
}

/* ==========================================================================
   2. FINANCE VIEW
   ========================================================================== */
export function FinanceView({ onBack }: { onBack: () => void }) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<(typeof FINANCE_CATEGORIES)[number]>('Tất cả')

  const filtered = MOCK_TRANSACTIONS.filter((tx) => {
    const matchCat = category === 'Tất cả' || tx.category === category
    const matchSearch =
      !search.trim() ||
      tx.title.toLowerCase().includes(search.toLowerCase()) ||
      tx.category.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <div className="space-y-5">
      <TabHeader
        title="Tài chính cá nhân"
        subtitle="Theo dõi dòng tiền, hạn mức an toàn mỗi ngày và phân bổ 3 hũ Thu/Chi"
        icon={<CoinIcon size={22} className="text-clover-border" />}
        onBack={onBack}
        actions={
          <PixelButton variant="primary" size="sm">
            <img
              src="/assets/clover-cozy/icon-plus.png"
              alt=""
              aria-hidden="true"
              className="h-5 w-5 object-contain"
            />
            Ghi thu / chi
          </PixelButton>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <PixelCard bodyClassName="p-4">
          <p className="text-xs font-semibold text-clover-muted">Tổng số dư hiện tại</p>
          <p className="mt-1 font-display text-3xl font-bold text-clover-ink">18.450.000đ</p>
          <PixelBadge tone="accent" className="mt-2">
            +8.4% so với tháng trước
          </PixelBadge>
        </PixelCard>
        <PixelCard bodyClassName="p-4">
          <p className="text-xs font-semibold text-clover-muted">Tổng thu tháng 12</p>
          <p className="mt-1 font-display text-3xl font-bold text-clover-accent-deep">
            +12.500.000đ
          </p>
          <PixelBadge tone="soft" className="mt-2">
            2 nguồn thu
          </PixelBadge>
        </PixelCard>
        <PixelCard bodyClassName="p-4">
          <p className="text-xs font-semibold text-clover-muted">Tổng chi tháng 12</p>
          <p className="mt-1 font-display text-3xl font-bold text-[#A33634]">-4.820.000đ</p>
          <PixelBadge tone="coral" className="mt-2">
            Chi 38.5% thu nhập
          </PixelBadge>
        </PixelCard>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <PixelCard
          className="lg:col-span-8"
          headerTitle="Sổ giao dịch tháng 12"
          headerIcon={<CoinIcon size={18} className="text-clover-border" />}
          headerRight={<PixelBadge tone="soft">{filtered.length} khoản</PixelBadge>}
          showCornerClover
        >
          <div className="mb-4 space-y-3">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm khoản chi, cà phê, sách, lương..."
              aria-label="Tìm kiếm giao dịch"
              className="w-full rounded-lg border-2 border-clover-border bg-clover-surface px-3.5 py-2 text-sm text-clover-ink placeholder:text-clover-muted focus:bg-clover-card focus:outline-2 focus:outline-offset-2 focus:outline-clover-accent-bright"
            />
            <div className="flex flex-wrap gap-1.5">
              {FINANCE_CATEGORIES.map((cat) => (
                <PixelButton
                  key={cat}
                  variant={category === cat ? 'active' : 'secondary'}
                  size="sm"
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </PixelButton>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            {filtered.map((tx) => (
              <div
                key={tx.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border-2 border-clover-border/20 bg-clover-surface px-3.5 py-2.5"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-clover-ink">{tx.title}</p>
                  <div className="mt-1 flex items-center gap-2 text-xs text-clover-muted">
                    <PixelBadge tone={tx.type === 'income' ? 'soft' : 'neutral'}>
                      {tx.category}
                    </PixelBadge>
                    <span>{tx.date}/2026</span>
                  </div>
                </div>
                <span
                  className={`font-display text-lg font-bold ${
                    tx.type === 'income' ? 'text-clover-accent-deep' : 'text-[#A33634]'
                  }`}
                >
                  {tx.amount}
                </span>
              </div>
            ))}
            {filtered.length === 0 && (
              <p className="rounded-lg border-2 border-dashed border-clover-border/30 bg-clover-surface p-6 text-center text-sm text-clover-muted">
                Không có giao dịch mẫu khớp bộ lọc hiện tại.
              </p>
            )}
          </div>
        </PixelCard>

        <div className="space-y-5 lg:col-span-4">
          <PixelCard
            headerTitle="Hạn mức an toàn mỗi ngày"
            headerTone="sun"
            headerIcon={
              <img
                src="/assets/clover-cozy/icon-alert.png"
                alt=""
                aria-hidden="true"
                className="h-5 w-5 object-contain"
              />
            }
            showCornerClover
          >
            <p className="text-xs font-medium text-clover-muted">
              Chi tối đa hôm nay để giữ vững mục tiêu tiết kiệm tháng 12
            </p>
            <p className="mt-1 font-display text-3xl font-bold text-clover-ink">245.000đ</p>
            <div className="mt-3 space-y-2">
              <PixelProgress value={120} max={245} label="Đã dùng hôm nay: 120.000đ" tone="sun" />
              <p className="text-xs font-semibold text-clover-accent-deep">
                Còn lại 125.000đ cho buổi tối — rất an toàn!
              </p>
            </div>
          </PixelCard>

          <PixelCard headerTitle="Phân bổ 3 hũ Thu/Chi" headerTone="mint" showCornerClover>
            <div className="space-y-3.5">
              {MOCK_THREE_JARS.map((jar) => (
                <div key={jar.label} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-clover-ink">{jar.label}</span>
                    <span className="font-display text-sm font-bold text-clover-border">
                      {jar.amount}
                    </span>
                  </div>
                  <PixelProgress value={jar.pct} tone={jar.tone} showPercent={false} />
                </div>
              ))}
            </div>
          </PixelCard>

          <PixelCard headerTitle="Ngân sách danh mục" headerTone="deep">
            <div className="space-y-3.5">
              {MOCK_BUDGETS.map((b) => (
                <div key={b.label} className="space-y-1">
                  <PixelProgress value={b.used} label={b.label} tone={b.tone} />
                  <p className="text-xs text-clover-muted">{b.detail}</p>
                </div>
              ))}
            </div>
          </PixelCard>
        </div>
      </div>
    </div>
  )
}

/* ==========================================================================
   3. CALENDAR VIEW
   ========================================================================== */
export function CalendarView({ onBack }: { onBack: () => void }) {
  const weekDays = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN']

  return (
    <div className="space-y-5">
      <TabHeader
        title="Lịch Dương & Âm lịch"
        subtitle="Tháng 12/2026 kèm ngày Âm lịch từng ô, ghi chú nhanh và lịch trình tuần"
        icon={<CalendarIcon size={22} className="text-clover-border" />}
        onBack={onBack}
        actions={
          <PixelButton variant="primary" size="sm">
            <img
              src="/assets/clover-cozy/icon-plus.png"
              alt=""
              aria-hidden="true"
              className="h-5 w-5 object-contain"
            />
            Thêm sự kiện
          </PixelButton>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <PixelCard
          className="lg:col-span-8"
          headerTitle="Tháng 12 / 2026"
          headerIcon={<CalendarIcon size={18} className="text-clover-border" />}
          headerRight={<PixelBadge tone="sun">Hôm nay: 03/12 • 24/10 ÂL</PixelBadge>}
          showCornerClover
        >
          <div className="grid grid-cols-7 gap-1.5 text-center sm:gap-2">
            {weekDays.map((d) => (
              <div
                key={d}
                className="rounded-md border-2 border-clover-border/25 bg-clover-header/60 py-1 font-display text-sm font-bold text-clover-ink"
              >
                {d}
              </div>
            ))}
            {MOCK_CALENDAR_DAYS.map((cell, idx) =>
              cell ? (
                <div
                  key={cell.day}
                  className={`relative flex min-h-[64px] flex-col justify-between rounded-lg border-2 p-1.5 text-left sm:min-h-[76px] sm:p-2 ${
                    cell.isToday
                      ? 'border-clover-border bg-clover-sun/90 text-clover-border pixel-shadow-sm'
                      : 'border-clover-border/25 bg-clover-surface text-clover-ink hover:bg-clover-header/45'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span className="font-display text-lg font-bold leading-none">{cell.day}</span>
                    {cell.hasEvent && (
                      <span
                        title="Có sự kiện"
                        className={`h-2.5 w-2.5 rounded-full border border-clover-border ${
                          cell.isToday ? 'bg-clover-border' : 'bg-clover-accent-bright'
                        }`}
                      />
                    )}
                  </div>
                  <span
                    className={`self-end text-[11px] font-semibold leading-none ${
                      cell.isNewLunarMonth ? 'text-[#A33634]' : 'text-clover-muted'
                    }`}
                  >
                    {cell.lunar}
                  </span>
                </div>
              ) : (
                <div key={`empty-${idx}`} className="min-h-[64px] sm:min-h-[76px]" />
              ),
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-4 border-t-2 border-clover-border/15 pt-3 text-xs font-medium text-clover-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-[3px] border border-clover-border bg-clover-sun" />
              Hôm nay (03/12)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full border border-clover-border bg-clover-accent-bright" />
              Ngày có sự kiện
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="font-bold text-[#A33634]">1/11</span>
              Mùng 1 Âm lịch
            </span>
          </div>
        </PixelCard>

        <div className="space-y-5 lg:col-span-4">
          <PixelCard headerTitle="Ghi chú nhanh" headerTone="sun" showCornerClover>
            <ul className="space-y-3">
              {MOCK_QUICK_NOTES.map((note) => (
                <li
                  key={note.id}
                  className="rounded-lg border-2 border-clover-border/30 bg-clover-surface p-3 pl-9 text-sm text-clover-ink"
                  style={{
                    backgroundImage: "url('/assets/clover-cozy/note-banner.png')",
                    backgroundSize: '100% 100%',
                  }}
                >
                  <PixelBadge tone="soft" className="mb-1.5">
                    {note.tag}
                  </PixelBadge>
                  <p className="leading-snug font-medium text-clover-ink">{note.text}</p>
                </li>
              ))}
            </ul>
          </PixelCard>

          <PixelCard headerTitle="Sự kiện sắp tới trong tuần" headerTone="mint" showCornerClover>
            <div className="space-y-2.5">
              {MOCK_EVENTS.map((ev) => (
                <div
                  key={ev.id}
                  className="rounded-lg border-2 border-clover-border/20 bg-clover-surface p-3"
                >
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className="font-display text-xs font-bold text-clover-border">
                      {ev.day} • {ev.time}
                    </span>
                    <PixelBadge tone={ev.status === 'Xong' ? 'neutral' : 'soft'}>
                      {ev.tag}
                    </PixelBadge>
                  </div>
                  <p className="text-sm font-semibold text-clover-ink">{ev.title}</p>
                </div>
              ))}
            </div>
          </PixelCard>
        </div>
      </div>
    </div>
  )
}

/* ==========================================================================
   4. TASKS VIEW (Real CRUD max 3/day + 5m Pause/Cancel Timer + Real Habits)
   ========================================================================== */
export function TasksView({
  onBack,
  tasks,
  habits,
  cloverCount,
  rechargedToday,
  onToggleTask,
  onAddTask,
  onUpdateTask,
  onDeleteTask,
  onToggleHabit,
  onNotify,
}: {
  onBack: () => void
  tasks: MockTask[]
  habits: HabitItem[]
  cloverCount: number
  rechargedToday: boolean
  onToggleTask: (id: string) => void
  onAddTask: (draft: { title: string; category: string; reward: number }) => void
  onUpdateTask: (id: string, draft: { title: string; category: string; reward: number }) => void
  onDeleteTask: (id: string) => void
  onToggleHabit: (id: string) => void
  onNotify: (msg: string) => void
}) {
  // 5-minute countdown timer state
  const [activeTimerId, setActiveTimerId] = useState<string | null>(null)
  const [secondsLeft, setSecondsLeft] = useState(300)
  const [timerPaused, setTimerPaused] = useState(false)

  // Add / Edit task form state
  const [formOpen, setFormOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [draftTitle, setDraftTitle] = useState('')
  const [draftCategory, setDraftCategory] = useState('Cá nhân')
  const [draftReward, setDraftReward] = useState(1)

  const atLimit = tasks.length >= MAX_DAILY_TASKS

  useEffect(() => {
    if (!activeTimerId || timerPaused) return
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          const finishedTask = tasks.find((t) => t.id === activeTimerId)
          setActiveTimerId(null)
          setTimerPaused(false)
          onNotify(
            `Hết 5 phút tập trung${finishedTask ? ` cho "${finishedTask.title}"` : ''}! Nghỉ mắt chút hoặc tick nhận cỏ 4 lá nhé.`,
          )
          return 300
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [activeTimerId, timerPaused, tasks, onNotify])

  const startTimer = (id: string) => {
    setActiveTimerId(id)
    setSecondsLeft(300)
    setTimerPaused(false)
  }

  const cancelTimer = () => {
    setActiveTimerId(null)
    setSecondsLeft(300)
    setTimerPaused(false)
  }

  const openAddForm = () => {
    if (atLimit) return
    setEditingId(null)
    setDraftTitle('')
    setDraftCategory('Cá nhân')
    setDraftReward(1)
    setFormOpen(true)
  }

  const openEditForm = (task: MockTask) => {
    setEditingId(task.id)
    setDraftTitle(task.title)
    setDraftCategory(task.category)
    setDraftReward(task.reward)
    setFormOpen(true)
  }

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const cleanTitle = draftTitle.trim()
    if (!cleanTitle) return
    const payload = {
      title: cleanTitle,
      category: draftCategory.trim() || 'Cá nhân',
      reward: draftReward,
    }
    if (editingId) {
      onUpdateTask(editingId, payload)
    } else if (!atLimit) {
      onAddTask(payload)
    }
    setFormOpen(false)
    setEditingId(null)
    setDraftTitle('')
  }

  const handleDelete = (id: string) => {
    if (activeTimerId === id) cancelTimer()
    if (editingId === id) {
      setFormOpen(false)
      setEditingId(null)
    }
    onDeleteTask(id)
  }

  const formatMMSS = (sec: number) =>
    `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`

  const doneCount = tasks.filter((t) => t.done).length
  const gardenLevel = Math.floor(cloverCount / 10) + 1
  const nextLevelClovers = gardenLevel * 10

  return (
    <div className="space-y-5">
      <TabHeader
        title="Nhiệm vụ & Khu vườn Cỏ 4 lá"
        subtitle="Tối đa 3 nhiệm vụ trọng tâm/ngày, hẹn giờ tập trung 5 phút và tích lũy cỏ 4 lá"
        icon={<CheckListIcon size={22} className="text-clover-border" />}
        onBack={onBack}
        actions={
          <PixelButton
            variant="primary"
            size="sm"
            disabled={atLimit}
            onClick={openAddForm}
            title={
              atLimit
                ? 'Đã đủ 3 nhiệm vụ trọng tâm hôm nay — hoàn thành hoặc xóa bớt để thêm việc mới'
                : 'Tạo nhiệm vụ mới'
            }
          >
            <img
              src="/assets/clover-cozy/icon-plus.png"
              alt=""
              aria-hidden="true"
              className="h-5 w-5 object-contain"
            />
            Tạo nhiệm vụ ({tasks.length}/{MAX_DAILY_TASKS})
          </PixelButton>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <PixelCard
            headerTitle="3 Nhiệm vụ hôm nay"
            headerIcon={<CheckListIcon size={18} className="text-clover-border" />}
            headerRight={
              <PixelBadge tone="sun">
                {doneCount}/{tasks.length} hoàn thành
              </PixelBadge>
            }
            showCornerClover
          >
            <PixelProgress
              value={doneCount}
              max={Math.max(1, tasks.length)}
              label="Tiến độ mục tiêu trong ngày"
              className="mb-4"
            />

            {atLimit && !formOpen && (
              <div className="mb-4 flex items-center gap-2 rounded-lg border-2 border-clover-border/35 bg-clover-sun/35 px-3 py-2 text-xs font-semibold text-clover-ink">
                <img
                  src="/assets/clover-cozy/icon-alert.png"
                  alt=""
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 object-contain"
                />
                Đã đủ 3 nhiệm vụ trọng tâm hôm nay — hoàn thành hoặc xóa bớt để thêm việc mới.
              </div>
            )}

            {/* Inline Add / Edit Task Form */}
            {formOpen && (
              <form
                onSubmit={handleFormSubmit}
                className="mb-4 space-y-3 rounded-lg border-2 border-clover-border bg-clover-header/35 p-3.5"
              >
                <p className="font-display text-sm font-bold text-clover-ink">
                  {editingId ? 'Chỉnh sửa nhiệm vụ' : 'Thêm nhiệm vụ trọng tâm mới'}
                </p>
                <div>
                  <label htmlFor="task-title" className="mb-1 block text-xs font-semibold text-clover-muted">
                    Nội dung nhiệm vụ
                  </label>
                  <input
                    id="task-title"
                    type="text"
                    required
                    maxLength={90}
                    value={draftTitle}
                    onChange={(e) => setDraftTitle(e.target.value)}
                    placeholder="Ví dụ: Viết báo cáo tuần trong 20 phút..."
                    className="w-full rounded-lg border-2 border-clover-border bg-clover-card px-3 py-2 text-sm text-clover-ink focus:outline-2 focus:outline-offset-2 focus:outline-clover-accent-bright"
                  />
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="task-cat" className="mb-1 block text-xs font-semibold text-clover-muted">
                      Nhóm
                    </label>
                    <input
                      id="task-cat"
                      type="text"
                      maxLength={24}
                      value={draftCategory}
                      onChange={(e) => setDraftCategory(e.target.value)}
                      className="w-full rounded-lg border-2 border-clover-border bg-clover-card px-3 py-1.5 text-sm text-clover-ink"
                    />
                  </div>
                  <div>
                    <label htmlFor="task-reward" className="mb-1 block text-xs font-semibold text-clover-muted">
                      Phần thưởng Cỏ 4 lá
                    </label>
                    <select
                      id="task-reward"
                      value={draftReward}
                      onChange={(e) => setDraftReward(Number(e.target.value))}
                      className="w-full rounded-lg border-2 border-clover-border bg-clover-card px-3 py-1.5 text-sm font-semibold text-clover-ink"
                    >
                      <option value={1}>+1 Cỏ 4 lá (Nhẹ nhàng)</option>
                      <option value={2}>+2 Cỏ 4 lá (Quan trọng)</option>
                      <option value={3}>+3 Cỏ 4 lá (Thử thách)</option>
                    </select>
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <PixelButton
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setFormOpen(false)
                      setEditingId(null)
                    }}
                  >
                    Hủy
                  </PixelButton>
                  <PixelButton type="submit" variant="primary" size="sm">
                    {editingId ? 'Lưu thay đổi' : 'Thêm vào hôm nay'}
                  </PixelButton>
                </div>
              </form>
            )}

            <div className="space-y-3">
              {tasks.map((task) => {
                const isTiming = activeTimerId === task.id
                return (
                  <div
                    key={task.id}
                    className={`rounded-lg border-2 p-3.5 ${
                      task.done
                        ? 'border-clover-border/20 bg-clover-surface/75'
                        : 'border-clover-border/40 bg-clover-surface'
                    }`}
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex min-w-0 items-start gap-3">
                        <button
                          type="button"
                          onClick={() => onToggleTask(task.id)}
                          aria-label={`Đánh dấu hoàn thành: ${task.title}`}
                          aria-pressed={task.done}
                          className="mt-0.5 shrink-0 cursor-pointer transition-transform active:scale-95"
                        >
                          <img
                            src={
                              task.done
                                ? '/assets/clover-cozy/checkbox-checked.png'
                                : '/assets/clover-cozy/checkbox-unchecked.png'
                            }
                            alt=""
                            className="h-7 w-7 object-contain"
                          />
                        </button>
                        <div className="min-w-0">
                          <div className="mb-1 flex flex-wrap items-center gap-1.5">
                            <PixelBadge tone="neutral">{task.category}</PixelBadge>
                            <PixelBadge tone="soft">
                              <CloverIcon size={13} />+{task.reward} lá
                            </PixelBadge>
                          </div>
                          <p
                            className={`text-sm font-semibold ${
                              task.done ? 'text-clover-muted line-through' : 'text-clover-ink'
                            }`}
                          >
                            {task.title}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                        {!isTiming && (
                          <PixelButton
                            variant="secondary"
                            size="sm"
                            onClick={() => startTimer(task.id)}
                            aria-label={`Bắt đầu đếm ngược 5 phút cho ${task.title}`}
                          >
                            <TimerIcon size={14} />
                            <span className="font-display text-sm font-bold">5m</span>
                          </PixelButton>
                        )}

                        <PixelButton
                          variant={task.done ? 'active' : 'primary'}
                          size="sm"
                          onClick={() => onToggleTask(task.id)}
                        >
                          <CloverIcon size={15} />
                          {task.done ? 'Đã nhận' : 'Tick +lá'}
                        </PixelButton>

                        <PixelButton
                          variant="ghost"
                          size="sm"
                          onClick={() => openEditForm(task)}
                          aria-label={`Sửa ${task.title}`}
                        >
                          Sửa
                        </PixelButton>
                        <PixelButton
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(task.id)}
                          aria-label={`Xóa ${task.title}`}
                          className="text-[#A33634]"
                        >
                          Xóa
                        </PixelButton>
                      </div>
                    </div>

                    {/* Active 5m Countdown Bar right inside the task card */}
                    {isTiming && (
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border-2 border-clover-border bg-clover-sun/45 px-3 py-2">
                        <div className="flex items-center gap-2">
                          <TimerIcon size={16} className="text-clover-border" />
                          <span className="font-display text-lg font-bold text-clover-ink">
                            {formatMMSS(secondsLeft)}
                          </span>
                          <span className="text-xs font-semibold text-clover-muted">
                            {timerPaused ? 'Đã tạm dừng' : 'Đang tập trung 5 phút...'}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <PixelButton
                            variant="secondary"
                            size="sm"
                            onClick={() => setTimerPaused((p) => !p)}
                          >
                            {timerPaused ? 'Tiếp tục' : 'Tạm dừng'}
                          </PixelButton>
                          <PixelButton variant="coral" size="sm" onClick={cancelTimer}>
                            Hủy
                          </PixelButton>
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}

              {tasks.length === 0 && (
                <div className="rounded-lg border-2 border-dashed border-clover-border/35 bg-clover-surface p-6 text-center">
                  <p className="text-sm font-medium text-clover-muted">
                    Danh sách hôm nay đang trống. Hãy chọn tối đa 3 việc quan trọng nhất!
                  </p>
                  <PixelButton variant="primary" size="sm" onClick={openAddForm} className="mt-3">
                    + Thêm nhiệm vụ đầu tiên
                  </PixelButton>
                </div>
              )}
            </div>
          </PixelCard>

          {/* Daily Habits with live check-in */}
          <PixelCard headerTitle="Thói quen hằng ngày" headerTone="deep" showCornerClover>
            <div className="space-y-4">
              {habits.map((habit) => {
                const pct = Math.min(100, Math.round((habit.streakDays / habit.targetDays) * 100))
                return (
                  <div
                    key={habit.id}
                    className="space-y-2 rounded-lg border-2 border-clover-border/20 bg-clover-surface p-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-clover-ink">{habit.title}</span>
                        <PixelBadge tone="sun">{habit.streakDays} ngày</PixelBadge>
                      </div>
                      <PixelButton
                        variant={habit.checkedToday ? 'active' : 'secondary'}
                        size="sm"
                        onClick={() => onToggleHabit(habit.id)}
                      >
                        {habit.checkedToday ? 'Đã check-in ✓' : '+ Check-in hôm nay'}
                      </PixelButton>
                    </div>
                    <PixelProgress
                      value={pct}
                      label={`Mục tiêu ${habit.streakDays}/${habit.targetDays} ngày`}
                    />
                  </div>
                )
              })}
            </div>
          </PixelCard>
        </div>

        {/* Right 5 cols: Clover Garden + Weekly Stats */}
        <div className="space-y-5 lg:col-span-5">
          <PixelCard
            headerTitle="Khu vườn Cỏ 4 lá của bạn"
            headerTone="mint"
            headerRight={<PixelBadge tone="accent">{cloverCount} lá</PixelBadge>}
            showCornerClover
          >
            <div className="rounded-lg border-2 border-clover-border bg-gradient-to-b from-[#D8F3DC] to-[#95D5B2] p-4">
              <div className="flex items-end justify-between gap-3">
                <div className="grid grid-cols-6 gap-1.5">
                  {Array.from({ length: 18 }, (_, i) => {
                    const filled = i < Math.min(18, cloverCount)
                    return (
                      <span
                        key={i}
                        className="flex h-11 w-11 items-center justify-center bg-contain bg-center bg-no-repeat"
                        style={{
                          backgroundImage: filled
                            ? "url('/assets/clover-cozy/slot-selected.png')"
                            : "url('/assets/clover-cozy/slot-default.png')",
                        }}
                      >
                        {filled && <CloverIcon size={28} />}
                      </span>
                    )
                  })}
                </div>
                <div className="shrink-0">
                  <MascotBunnyIcon size={58} resting={rechargedToday} />
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between border-t-2 border-clover-border/30 pt-2.5 text-xs font-semibold text-clover-ink">
                <span>Cấp độ: Đồng cỏ xanh tươi (Lv.{gardenLevel})</span>
                <span className="font-display text-sm font-bold text-clover-border">
                  {nextLevelClovers} lá → Lv.{gardenLevel + 1}
                </span>
              </div>
            </div>
          </PixelCard>

          <PixelCard headerTitle="Thống kê hoàn thành tuần" headerTone="sun" showCornerClover>
            <div className="flex h-44 items-end justify-between gap-2 rounded-lg border-2 border-clover-border/25 bg-clover-surface p-4">
              {MOCK_WEEKLY_STATS.map((item) => {
                const heightPct = Math.round((item.done / item.total) * 100)
                return (
                  <div key={item.day} className="flex flex-1 flex-col items-center gap-1.5">
                    <span className="font-display text-xs font-semibold text-clover-muted">
                      {item.done}/{item.total}
                    </span>
                    <div className="flex h-24 w-full items-end rounded-sm border-2 border-clover-border/35 bg-clover-card p-0.5">
                      <div
                        className="w-full rounded-[2px] bg-clover-accent-bright"
                        style={{
                          height: `${heightPct}%`,
                          backgroundImage:
                            'repeating-linear-gradient(0deg, #52B788 0px, #52B788 6px, #74C69D 6px, #74C69D 8px)',
                        }}
                      />
                    </div>
                    <span className="font-display text-xs font-bold text-clover-ink">
                      {item.day}
                    </span>
                  </div>
                )
              })}
            </div>
            <p className="mt-3 text-xs text-clover-muted">
              Tổng tuần này:{' '}
              <strong className="text-clover-ink">26/32 nhiệm vụ (81%)</strong> • Giữ phong độ đều
              đặn!
            </p>
          </PixelCard>
        </div>
      </div>
    </div>
  )
}

/* ==========================================================================
   5. HOROSCOPE VIEW
   ========================================================================== */
export function HoroscopeView({ onBack }: { onBack: () => void }) {
  const [mode, setMode] = useState<'today' | 'month'>('today')
  const data = MOCK_HOROSCOPE_MODES[mode]

  const detailIcon = (key: string) => {
    if (key === 'work') {
      return (
        <img
          src="/assets/clover-cozy/icon-energy.png"
          alt=""
          aria-hidden="true"
          className="h-5 w-5 object-contain"
        />
      )
    }
    if (key === 'wealth') return <CoinIcon size={18} className="text-clover-border" />
    if (key === 'health') return <CloverIcon size={18} />
    return (
      <img
        src="/assets/clover-cozy/icon-heart.png"
        alt=""
        aria-hidden="true"
        className="h-5 w-5 object-contain"
      />
    )
  }

  return (
    <div className="space-y-5">
      <TabHeader
        title="Tử vi & Năng lượng"
        subtitle="Xem nhanh tử vi theo ngày hoặc tổng quan tháng 12/2026 dựa trên bản mệnh mẫu"
        icon={<SparkleIcon size={22} className="text-clover-border" />}
        onBack={onBack}
        actions={
          <div className="flex gap-1.5" role="tablist" aria-label="Chế độ xem tử vi">
            <PixelButton
              variant={mode === 'today' ? 'active' : 'secondary'}
              size="sm"
              role="tab"
              aria-selected={mode === 'today'}
              onClick={() => setMode('today')}
            >
              Tử vi Hôm nay
            </PixelButton>
            <PixelButton
              variant={mode === 'month' ? 'active' : 'secondary'}
              size="sm"
              role="tab"
              aria-selected={mode === 'month'}
              onClick={() => setMode('month')}
            >
              Tử vi Tháng 12/2026
            </PixelButton>
          </div>
        }
      />

      <PixelCard
        headerTitle={`${MOCK_HOROSCOPE_PROFILE.canChiYear} • ${MOCK_HOROSCOPE_PROFILE.birthDate}`}
        headerIcon={<SparkleIcon size={18} className="text-clover-border" />}
        headerTone="sun"
        headerRight={<PixelBadge tone="dark">{data.badge}</PixelBadge>}
        showCornerClover
      >
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <PixelBadge tone="soft">Bản mệnh: {MOCK_HOROSCOPE_PROFILE.element}</PixelBadge>
              <PixelBadge tone="neutral">{data.periodLabel}</PixelBadge>
            </div>
            <p className="rounded-r-lg border-l-4 border-clover-accent-bright bg-clover-surface p-3.5 text-sm leading-relaxed text-clover-ink">
              {data.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:col-span-5">
            <div className="rounded-lg border-2 border-clover-border/25 bg-clover-surface p-3">
              <p className="text-xs font-medium text-clover-muted">Can Chi</p>
              <p className="mt-1 text-sm font-semibold text-clover-ink">{data.canChi}</p>
            </div>
            <div className="rounded-lg border-2 border-clover-border/25 bg-clover-surface p-3">
              <p className="text-xs font-medium text-clover-muted">Ngũ hành tương tác</p>
              <p className="mt-1 text-sm font-semibold text-clover-accent-deep">{data.nguHanh}</p>
            </div>
            <div className="rounded-lg border-2 border-clover-border/25 bg-clover-surface p-3">
              <p className="text-xs font-medium text-clover-muted">Màu hợp & Số may</p>
              <p className="mt-1 text-sm font-semibold text-clover-ink">
                {data.luckyColor} • {data.luckyNumber}
              </p>
            </div>
            <div className="rounded-lg border-2 border-clover-border/25 bg-clover-surface p-3">
              <p className="text-xs font-medium text-clover-muted">Giờ hoàng đạo</p>
              <p className="mt-1 text-sm font-semibold text-clover-ink">{data.goodHours}</p>
            </div>
          </div>
        </div>
      </PixelCard>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {data.details.map((item) => (
          <PixelCard
            key={item.key}
            headerTitle={item.title}
            headerIcon={detailIcon(item.key)}
            headerTone={item.tone === 'sun' ? 'sun' : item.tone === 'coral' ? 'coral' : 'mint'}
            headerRight={
              <PixelBadge tone={item.tone === 'green' ? 'accent' : item.tone}>
                {item.tag}
              </PixelBadge>
            }
            showCornerClover
          >
            <PixelProgress
              value={item.score}
              label="Chỉ số năng lượng"
              tone={item.tone}
              className="mb-3.5"
            />
            <p className="text-sm leading-relaxed text-clover-ink">{item.note}</p>
          </PixelCard>
        ))}
      </div>
    </div>
  )
}
