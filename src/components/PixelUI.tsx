import type { ButtonHTMLAttributes, HTMLAttributes, KeyboardEvent, ReactNode } from 'react'
import { CloverIcon } from './PixelIcons'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'active' | 'sun' | 'coral'
type ButtonSize = 'sm' | 'md'

interface PixelButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
}

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-clover-accent text-[#0D2419] border-2 border-clover-border pixel-bevel hover:bg-[#86D1AA] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none',
  secondary:
    'bg-clover-card text-clover-ink border-2 border-clover-border pixel-bevel hover:bg-clover-surface active:translate-x-[2px] active:translate-y-[2px] active:shadow-none',
  ghost:
    'bg-transparent text-clover-ink border-2 border-transparent hover:bg-clover-header/70 hover:border-clover-border/40 active:translate-y-[1px]',
  active:
    'bg-clover-border text-clover-card border-2 border-clover-border shadow-[inset_2px_2px_0_rgba(255,255,255,0.18)] translate-x-[1px] translate-y-[1px]',
  sun:
    'bg-clover-sun text-[#1B4332] border-2 border-clover-border pixel-bevel hover:bg-[#FFDA80] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none',
  coral:
    'bg-clover-coral text-[#1B4332] border-2 border-clover-border pixel-bevel hover:bg-[#F59795] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none',
}

const BUTTON_SIZES: Record<ButtonSize, string> = {
  sm: 'min-h-[38px] px-3 py-1.5 text-sm',
  md: 'min-h-[44px] px-4 py-2 text-[15px]',
}

export function PixelButton({
  variant = 'secondary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}: PixelButtonProps) {
  return (
    <button
      type={type}
      className={`font-display inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg font-semibold leading-none transition-transform duration-100 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clover-border disabled:cursor-not-allowed disabled:opacity-50 ${BUTTON_VARIANTS[variant]} ${BUTTON_SIZES[size]} ${className}`}
      {...props}
    />
  )
}

type HeaderTone = 'mint' | 'deep' | 'sun' | 'coral'

const HEADER_TONES: Record<HeaderTone, string> = {
  mint: 'bg-clover-header text-clover-ink',
  deep: 'bg-clover-header-deep text-clover-ink',
  sun: 'bg-clover-sun/75 text-clover-ink',
  coral: 'bg-clover-coral/40 text-clover-ink',
}

interface PixelCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  interactive?: boolean
  headerTitle?: ReactNode
  headerIcon?: ReactNode
  headerRight?: ReactNode
  headerTone?: HeaderTone
  showCornerClover?: boolean
  bodyClassName?: string
  children: ReactNode
}

export function PixelCard({
  interactive = false,
  headerTitle,
  headerIcon,
  headerRight,
  headerTone = 'mint',
  showCornerClover = false,
  className = '',
  bodyClassName = '',
  onClick,
  onKeyDown,
  children,
  ...props
}: PixelCardProps) {
  const isClickable = interactive || Boolean(onClick)

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e)
    if (isClickable && onClick && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault()
      onClick(e as unknown as React.MouseEvent<HTMLDivElement>)
    }
  }

  return (
    <div
      role={isClickable ? 'button' : undefined}
      tabIndex={isClickable ? 0 : undefined}
      onClick={onClick}
      onKeyDown={isClickable ? handleKeyDown : onKeyDown}
      className={`pixel-panel overflow-hidden transition-all duration-150 ${
        isClickable
          ? 'pixel-panel-hover cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clover-border'
          : ''
      } ${className}`}
      {...props}
    >
      {headerTitle && (
        <div
          className={`flex flex-wrap items-center justify-between gap-2 border-b-2 border-clover-border px-4 py-2.5 shadow-[inset_0_2px_0_rgba(255,255,255,0.65)] ${HEADER_TONES[headerTone]}`}
        >
          <div className="flex items-center gap-2">
            {headerIcon}
            <h2 className="font-display text-lg font-semibold leading-tight text-clover-ink">
              {headerTitle}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {headerRight}
            {showCornerClover && <CloverIcon size={18} />}
          </div>
        </div>
      )}
      <div className={`p-5 ${bodyClassName}`}>{children}</div>
    </div>
  )
}

type BadgeTone = 'accent' | 'soft' | 'neutral' | 'dark' | 'sun' | 'coral'

interface PixelBadgeProps {
  tone?: BadgeTone
  className?: string
  children: ReactNode
}

const BADGE_TONES: Record<BadgeTone, string> = {
  accent: 'bg-clover-accent text-[#0D2419] border-clover-border',
  soft: 'bg-clover-header text-clover-ink border-clover-border',
  neutral: 'bg-clover-surface text-clover-muted border-clover-border',
  dark: 'bg-clover-border text-clover-card border-clover-border',
  sun: 'bg-clover-sun text-[#1B4332] border-clover-border',
  coral: 'bg-clover-coral/45 text-[#4A1717] border-clover-border',
}

export function PixelBadge({ tone = 'soft', className = '', children }: PixelBadgeProps) {
  return (
    <span
      className={`font-display inline-flex items-center gap-1.5 rounded-md border-2 px-2 py-0.5 text-xs font-semibold leading-none whitespace-nowrap shadow-[inset_1px_1px_0_rgba(255,255,255,0.7)] ${BADGE_TONES[tone]} ${className}`}
    >
      {children}
    </span>
  )
}

type ProgressTone = 'green' | 'sun' | 'coral'

interface PixelProgressProps {
  value: number
  max?: number
  label?: string
  showPercent?: boolean
  tone?: ProgressTone
  className?: string
}

const PROGRESS_CELLS: Record<ProgressTone, string> = {
  green: 'bg-clover-accent-bright shadow-[inset_0_2px_0_#B7E4C7,inset_0_-2px_0_#40916C]',
  sun: 'bg-clover-sun shadow-[inset_0_2px_0_#FFF3C4,inset_0_-2px_0_#E0A82E]',
  coral: 'bg-clover-coral shadow-[inset_0_2px_0_#FAD2D1,inset_0_-2px_0_#C95D5B]',
}

/** 16-bit segmented square-block progress bar */
export function PixelProgress({
  value,
  max = 100,
  label,
  showPercent = true,
  tone = 'green',
  className = '',
}: PixelProgressProps) {
  const safeMax = max > 0 ? max : 100
  const pct = Math.max(0, Math.min(100, Math.round((value / safeMax) * 100)))
  const totalBlocks = 16
  const filledBlocks = Math.round((pct / 100) * totalBlocks)

  return (
    <div className={`w-full ${className}`}>
      {(label || showPercent) && (
        <div className="mb-1.5 flex items-center justify-between gap-2 text-xs font-semibold text-clover-muted">
          <span>{label}</span>
          {showPercent && (
            <span className="font-display text-sm font-bold text-clover-ink">{pct}%</span>
          )}
        </div>
      )}
      <div
        role="progressbar"
        aria-label={label ?? 'Tiến độ'}
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        className="grid h-5 w-full grid-cols-16 gap-0.5 rounded-md border-2 border-clover-border bg-[#D8F3DC] p-0.5 shadow-[inset_2px_2px_0_rgba(27,67,50,0.12)]"
      >
        {Array.from({ length: totalBlocks }, (_, idx) => (
          <span
            key={idx}
            className={`h-full rounded-[2px] transition-colors duration-150 ${
              idx < filledBlocks ? PROGRESS_CELLS[tone] : 'bg-clover-card/70'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
