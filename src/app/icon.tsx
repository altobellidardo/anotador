import { ImageResponse } from 'next/og'
import { AppIconMark } from '@/lib/app-icon'

export const contentType = 'image/png'

const ICON_SIZES = [192, 512] as const

export function generateImageMetadata() {
  return ICON_SIZES.map((size) => ({
    id: String(size),
    size: { width: size, height: size },
    contentType
  }))
}

export default async function Icon({ id }: { id: Promise<string> }) {
  const requested = Number(await id)
  const dimension = ICON_SIZES.includes(requested as (typeof ICON_SIZES)[number])
    ? requested
    : ICON_SIZES[0]

  return new ImageResponse(<AppIconMark size={dimension} maskable />, {
    width: dimension,
    height: dimension
  })
}
