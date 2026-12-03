import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

/** Crisp 32x32 pixel-perfect 4-leaf clover sprite (rendered via nearest-neighbor PNG) */
export function CloverIcon({
  size = 20,
  className = '',
}: {
  size?: number
  className?: string
}) {
  return (
    <img
      src="/assets/clover-cozy/clover-sprite.png"
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      style={{ width: size, height: size, imageRendering: 'pixelated' }}
      className={`inline-block shrink-0 select-none ${className}`}
    />
  )
}

/** Cozy 24x24 Stardew-style pixel bunny mascot with a tiny clover sprout on its head */
export function MascotBunnyIcon({
  size = 48,
  resting = false,
  className = '',
  ...props
}: IconProps & { resting?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {/* Ground shadow */}
      <rect x="6" y="21" width="12" height="2" fill="#1B4332" fillOpacity="0.22" />

      {/* Tiny clover sprout on head */}
      <rect x="11" y="3" width="2" height="3" fill="#2D5A3C" />
      <rect x="9" y="2" width="2" height="2" fill="#7ED957" />
      <rect x="13" y="2" width="2" height="2" fill="#52B788" />

      {/* Bunny ears outline */}
      <rect x="7" y="3" width="3" height="6" fill="#1B4332" />
      <rect x="14" y="3" width="3" height="6" fill="#1B4332" />
      {/* Bunny ears inner */}
      <rect x="8" y="4" width="1" height="5" fill="#FFFDF7" />
      <rect x="15" y="4" width="1" height="5" fill="#FFFDF7" />
      <rect x="8" y="5" width="1" height="3" fill="#F28482" fillOpacity="0.7" />
      <rect x="15" y="5" width="1" height="3" fill="#F28482" fillOpacity="0.7" />

      {/* Head & body outline */}
      <rect x="6" y="8" width="12" height="1" fill="#1B4332" />
      <rect x="5" y="9" width="1" height="6" fill="#1B4332" />
      <rect x="18" y="9" width="1" height="6" fill="#1B4332" />
      <rect x="6" y="15" width="1" height="5" fill="#1B4332" />
      <rect x="17" y="15" width="1" height="5" fill="#1B4332" />
      <rect x="7" y="20" width="10" height="1" fill="#1B4332" />

      {/* Cream body fill */}
      <rect x="6" y="9" width="12" height="6" fill="#FFFDF7" />
      <rect x="7" y="15" width="10" height="5" fill="#FFFDF7" />
      {/* Soft mint belly shading */}
      <rect x="7" y="18" width="10" height="2" fill="#D8F3DC" />
      <rect x="18" y="16" width="2" height="3" fill="#FFFDF7" />
      <rect x="20" y="16" width="1" height="3" fill="#1B4332" />

      {/* Green scarf */}
      <rect x="6" y="14" width="12" height="2" fill="#52B788" />
      <rect x="13" y="15" width="3" height="3" fill="#40916C" />

      {/* Eyes (closed if resting) */}
      {resting ? (
        <>
          <rect x="8" y="11" width="2" height="1" fill="#1B4332" />
          <rect x="14" y="11" width="2" height="1" fill="#1B4332" />
          {/* Little yellow Zzz */}
          <rect x="19" y="5" width="3" height="1" fill="#1B4332" />
          <rect x="20" y="6" width="1" height="1" fill="#1B4332" />
          <rect x="19" y="7" width="3" height="1" fill="#1B4332" />
        </>
      ) : (
        <>
          <rect x="8" y="10" width="2" height="2" fill="#1B4332" />
          <rect x="14" y="10" width="2" height="2" fill="#1B4332" />
          <rect x="8" y="10" width="1" height="1" fill="#FFFFFF" />
          <rect x="14" y="10" width="1" height="1" fill="#FFFFFF" />
        </>
      )}

      {/* Rosy cheeks & tiny nose */}
      <rect x="7" y="12" width="2" height="1" fill="#F28482" />
      <rect x="15" y="12" width="2" height="1" fill="#F28482" />
      <rect x="11" y="11" width="2" height="1" fill="#F28482" />
    </svg>
  )
}

export function MiniFlowerIcon({ size = 14, className = '', ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="5" y="1" width="2" height="3" fill="#FFFFFF" />
      <rect x="5" y="8" width="2" height="3" fill="#FFFFFF" />
      <rect x="1" y="5" width="3" height="2" fill="#FFFFFF" />
      <rect x="8" y="5" width="3" height="2" fill="#FFFFFF" />
      <rect x="4" y="4" width="4" height="4" fill="#FFD166" />
      <rect x="5" y="5" width="2" height="2" fill="#F28482" fillOpacity="0.45" />
    </svg>
  )
}

export function BellIcon({ size = 18, className = '', ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="7" y="1" width="2" height="2" />
      <rect x="5" y="3" width="6" height="2" />
      <rect x="4" y="5" width="8" height="5" />
      <rect x="2" y="10" width="12" height="2" />
      <rect x="6" y="13" width="4" height="2" />
      <rect x="6" y="5" width="2" height="3" fill="#FFD166" />
    </svg>
  )
}

export function CalendarIcon({ size = 18, className = '', ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="4" y="1" width="2" height="3" />
      <rect x="10" y="1" width="2" height="3" />
      <rect x="2" y="3" width="12" height="3" />
      <rect x="2" y="6" width="2" height="8" />
      <rect x="12" y="6" width="2" height="8" />
      <rect x="2" y="12" width="12" height="2" />
      <rect x="4" y="6" width="8" height="6" fill="#F8FBF5" />
      <rect x="5" y="7" width="2" height="2" fill="#52B788" />
      <rect x="9" y="7" width="2" height="2" fill="#FFD166" />
      <rect x="5" y="10" width="2" height="1" fill="#1B4332" />
    </svg>
  )
}

export function CoinIcon({ size = 18, className = '', ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="5" y="1" width="6" height="2" />
      <rect x="3" y="3" width="2" height="10" />
      <rect x="11" y="3" width="2" height="10" />
      <rect x="5" y="13" width="6" height="2" />
      <rect x="5" y="3" width="6" height="10" fill="#FFD166" />
      <rect x="6" y="4" width="2" height="2" fill="#FFFDF7" />
      <rect x="7" y="5" width="2" height="6" fill="#1B4332" />
    </svg>
  )
}

export function CheckListIcon({ size = 18, className = '', ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="2" y="2" width="3" height="3" fill="#52B788" />
      <rect x="7" y="3" width="7" height="2" />
      <rect x="2" y="7" width="3" height="3" fill="#7ED957" />
      <rect x="7" y="8" width="7" height="2" />
      <rect x="2" y="12" width="3" height="3" fill="#FFD166" />
      <rect x="7" y="13" width="5" height="2" />
    </svg>
  )
}

export function SparkleIcon({ size = 18, className = '', ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="7" y="1" width="2" height="4" />
      <rect x="7" y="11" width="2" height="4" />
      <rect x="1" y="7" width="4" height="2" />
      <rect x="11" y="7" width="4" height="2" />
      <rect x="5" y="5" width="6" height="6" fill="#FFD166" />
      <rect x="7" y="7" width="2" height="2" fill="#FFFDF7" />
    </svg>
  )
}

export function FlameIcon({ size = 16, className = '', ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="7" y="1" width="2" height="2" fill="#1B4332" />
      <rect x="5" y="3" width="6" height="3" fill="#F28482" />
      <rect x="4" y="6" width="8" height="6" fill="#FFD166" />
      <rect x="6" y="12" width="4" height="2" fill="#1B4332" />
      <rect x="7" y="7" width="2" height="4" fill="#FFFDF7" />
    </svg>
  )
}

export function TimerIcon({ size = 14, className = '', ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="6" y="1" width="4" height="2" />
      <rect x="4" y="4" width="8" height="2" />
      <rect x="3" y="6" width="2" height="6" />
      <rect x="11" y="6" width="2" height="6" />
      <rect x="4" y="12" width="8" height="2" />
      <rect x="7" y="7" width="2" height="3" fill="#40916C" />
      <rect x="9" y="9" width="2" height="1" fill="#40916C" />
    </svg>
  )
}

export function HeartIcon({ size = 16, className = '', ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="3" y="3" width="4" height="2" fill="#F28482" />
      <rect x="9" y="3" width="4" height="2" fill="#F28482" />
      <rect x="2" y="5" width="12" height="4" fill="#F28482" />
      <rect x="4" y="9" width="8" height="2" fill="#F28482" />
      <rect x="6" y="11" width="4" height="2" fill="#F28482" />
      <rect x="7" y="13" width="2" height="1" fill="#1B4332" />
      <rect x="4" y="5" width="2" height="1" fill="#FFFDF7" />
    </svg>
  )
}

export function BatteryIcon({ size = 16, className = '', ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="2" y="4" width="10" height="2" />
      <rect x="2" y="10" width="10" height="2" />
      <rect x="2" y="6" width="2" height="4" />
      <rect x="10" y="6" width="2" height="4" />
      <rect x="12" y="6" width="2" height="4" />
      <rect x="4" y="6" width="6" height="4" fill="#7ED957" />
    </svg>
  )
}

export function ArrowLeftIcon({ size = 16, className = '', ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="6" y="3" width="2" height="2" />
      <rect x="4" y="5" width="2" height="2" />
      <rect x="2" y="7" width="12" height="2" />
      <rect x="4" y="9" width="2" height="2" />
      <rect x="6" y="11" width="2" height="2" />
    </svg>
  )
}
