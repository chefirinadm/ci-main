'use client'
import { usePathname } from 'next/navigation'

/** Pages that bring their own design hide the shared pieces: the home page always, others if listed in `also` */
export default function HideOnHome({ children, also = [] }: { children: React.ReactNode; also?: string[] }) {
  const path = usePathname()
  return path === '/' || also.includes(path) ? null : <>{children}</>
}
