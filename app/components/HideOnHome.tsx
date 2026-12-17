'use client'
import { usePathname } from 'next/navigation'

/** The home page brings its own header, footer and WhatsApp button */
export default function HideOnHome({ children }: { children: React.ReactNode }) {
  return usePathname() === '/' ? null : <>{children}</>
}
