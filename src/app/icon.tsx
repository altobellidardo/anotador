import { ImageResponse } from 'next/og'

export const contentType = 'image/png'

const ICON_SIZES = [192, 512] as const

export function generateImageMetadata () {
  return ICON_SIZES.map(size => ({
    id: String(size),
    size: { width: size, height: size },
    contentType,
  }))
}

export default async function Icon ({ id }: { id: Promise<string> }) {
  const requested = Number(await id)
  const dimension = ICON_SIZES.includes(requested as typeof ICON_SIZES[number])
    ? requested
    : ICON_SIZES[0]

  const border = Math.round(dimension * 0.0625)
  const emoji = Math.round(dimension * 0.5)

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#09090b',
          border: `${border}px solid #b45309`,
        }}
      >
        <div style={{ fontSize: emoji }}>🃏</div>
      </div>
    ),
    { width: dimension, height: dimension }
  )
}
