export default function Logo({ size = 36, className = '' }) {
  return (
    <img
      src="/logo.png"
      alt="Cliprr"
      width={size}
      height={size}
      className={`rounded-lg ${className}`}
      style={{ boxShadow: '0 0 24px -8px rgba(168, 85, 247, 0.7)' }}
    />
  )
}
