import { ImageResponse } from 'next/og'
import { AppIconMark } from '@/lib/app-icon'

export const contentType = 'image/png'
export const size = { width: 180, height: 180 }

export default function AppleIcon() {
  return new ImageResponse(<AppIconMark size={size.width} />, { ...size })
}
