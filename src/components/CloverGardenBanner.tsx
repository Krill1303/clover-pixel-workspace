import { MAX_MONTHLY_RECHARGES } from '../data/storage'
import { CloverIcon, FlameIcon, MascotBunnyIcon } from './PixelIcons'
import { PixelBadge, PixelButton } from './PixelUI'

interface CloverGardenBannerProps {
  cloverCount: number
  streakDays: number
  rechargedToday: boolean
  rechargesUsed: number
  onRecharge: () => void
}

export function CloverGardenBanner({
  cloverCount,
  streakDays,
  rechargedToday,
  rechargesUsed,
  onRecharge,
}: CloverGardenBannerProps) {
  const remaining = Math.max(0, MAX_MONTHLY_RECHARGES - rechargesUsed)
  const visibleClovers = Math.min(10, Math.max(5, Math.floor(cloverCount / 3)))
  const isOutOfRecharges = !rechargedToday && remaining === 0

  return (
    <section aria-label="Vườn Cỏ 4 Lá Mini" className="mx-auto w-full max-w-7xl px-4 pt-5 sm:px-6">
      <div className="pixel-panel overflow-hidden bg-clover-card">
        <div className="flex flex-col gap-3 bg-gradient-to-r from-[#C7EDD4] via-[#D8F3DC] to-[#E9F5DB] px-4 py-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Left: Mascot Bunny inside Cozy Slot + Crisp 4-Leaf Clover Plot */}
          <div className="flex flex-wrap items-center gap-3.5">
            <div
              className="flex h-16 w-16 shrink-0 items-center justify-center bg-contain bg-center bg-no-repeat"
              style={{ backgroundImage: "url('/assets/clover-cozy/slot-selected.png')" }}
            >
              <MascotBunnyIcon size={44} resting={rechargedToday} />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-display text-lg font-bold leading-tight text-clover-ink">
                  Vườn Cỏ 4 Lá Mini
                </span>
                <PixelBadge tone="soft">
                  <CloverIcon size={15} />
                  {cloverCount} lá tích lũy
                </PixelBadge>
                {rechargedToday && <PixelBadge tone="sun">Đang sạc pin • Giữ Streak</PixelBadge>}
              </div>

              <div className="mt-1.5 flex flex-wrap items-center gap-2 rounded-lg border-2 border-clover-border/45 bg-[#B7E4C7]/65 px-3 py-1.5">
                <div className="flex flex-wrap items-end gap-1.5">
                  {Array.from({ length: visibleClovers }, (_, idx) => (
                    <CloverIcon key={idx} size={idx % 2 === 0 ? 22 : 18} />
                  ))}
                </div>
                <span className="text-xs font-medium text-clover-ink">
                  {rechargedToday
                    ? `Thỏ Mầm đang nghỉ ngơi giữ chuỗi Streak • Còn ${remaining}/${MAX_MONTHLY_RECHARGES} lượt sạc tháng này`
                    : `Đất xanh tốt • Còn ${remaining}/${MAX_MONTHLY_RECHARGES} lần sạc pin tháng này`}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Streak Bar + Monthly-Limited Recharge Button */}
          <div className="flex flex-wrap items-center gap-3 border-t-2 border-clover-border/20 pt-2.5 lg:border-t-0 lg:pt-0">
            <div className="flex items-center gap-2.5 rounded-lg border-2 border-clover-border bg-clover-card px-3 py-1.5 pixel-shadow-sm">
              <FlameIcon size={20} />
              <div>
                <p className="font-display text-sm font-bold leading-none text-clover-ink">
                  Streak {streakDays} ngày
                </p>
                <div className="mt-1 flex gap-1" aria-label={`Chuỗi ${streakDays} ngày`}>
                  {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((d, idx) => (
                    <span
                      key={d}
                      className={`flex h-4 w-5 items-center justify-center rounded-[3px] border border-clover-border font-display text-[10px] font-bold leading-none ${
                        idx < Math.min(7, streakDays)
                          ? 'bg-clover-sun text-clover-border'
                          : 'bg-clover-surface text-clover-muted'
                      }`}
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col items-start gap-1 sm:items-end">
              <PixelButton
                variant={rechargedToday ? 'sun' : 'secondary'}
                size="sm"
                disabled={rechargedToday || isOutOfRecharges}
                onClick={onRecharge}
                title={
                  isOutOfRecharges
                    ? `Đã dùng hết ${MAX_MONTHLY_RECHARGES}/${MAX_MONTHLY_RECHARGES} lần sạc pin trong tháng này`
                    : `Còn ${remaining}/${MAX_MONTHLY_RECHARGES} lần sạc pin tháng này`
                }
              >
                <img
                  src="/assets/clover-cozy/icon-energy.png"
                  alt=""
                  aria-hidden="true"
                  className="h-5 w-5 object-contain"
                />
                {rechargedToday
                  ? 'Đã sạc pin hôm nay'
                  : isOutOfRecharges
                    ? 'Hết lượt sạc tháng này'
                    : `Sạc pin nghỉ ngơi (${remaining}/${MAX_MONTHLY_RECHARGES})`}
              </PixelButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
