/** Rotating "Service autorizat R.A.R." seal. Purely decorative ring; the label is readable text. */
export function RarSeal({ className = '' }: { className?: string }) {
  return (
    <div className={`rar-seal ${className}`} role="img" aria-label="Service autorizat R.A.R. (Registrul Auto Român)">
      <svg viewBox="0 0 200 200" className="rar-seal-ring" aria-hidden="true">
        <defs>
          <path id="rar-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text>
          <textPath href="#rar-circle" startOffset="0">
            SERVICE AUTORIZAT · REGISTRUL AUTO ROMÂN · CLINCENI ·
          </textPath>
        </text>
      </svg>
      <span className="rar-seal-core" aria-hidden="true">
        <small>AUTORIZAT</small>
        <b>R.A.R.</b>
      </span>
    </div>
  )
}
