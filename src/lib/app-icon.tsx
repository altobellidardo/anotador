export function AppIconMark({ size, maskable = false }: { size: number; maskable?: boolean }) {
  const glyphSize = Math.round(size * (maskable ? 0.68 : 0.78))

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#09090b',
        backgroundImage:
          'radial-gradient(circle at 50% 0%, rgba(244, 63, 94, 0.16), rgba(9, 9, 11, 0) 65%)'
      }}
    >
      <svg width={glyphSize} height={glyphSize} viewBox='0 0 64 64' fill='none'>
        <g transform='translate(30 32) rotate(-14) translate(-30 -32)'>
          <rect
            x='16'
            y='12'
            width='28'
            height='40'
            rx='5'
            fill='#27272a'
            stroke='#52525b'
            strokeWidth='2'
          />
        </g>
        <g transform='translate(34 32) rotate(8) translate(-34 -32)'>
          <rect x='20' y='12' width='28' height='40' rx='5' fill='#fafafa' />
          <path d='M34 22L42 32L34 42L26 32Z' fill='#f43f5e' />
        </g>
      </svg>
    </div>
  )
}
