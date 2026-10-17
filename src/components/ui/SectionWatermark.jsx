export function SectionWatermark({ icon, label, color }) {
  return (
    <div
      className="section-watermark"
      style={{ '--watermark-color': color }}
      aria-hidden="true"
    >
      <span className="section-watermark__icon">{icon}</span>
      <span className="section-watermark__label">{label}</span>
    </div>
  )
}
