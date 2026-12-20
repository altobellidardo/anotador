export default function GameLoading() {
  return (
    <div
      role='status'
      aria-label='Cargando juego'
      className='flex flex-1 items-center justify-center p-8'
    >
      <svg
        width='64'
        height='64'
        viewBox='0 0 64 64'
        fill='none'
        aria-hidden='true'
        className='animate-pulse motion-reduce:animate-none'
      >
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
