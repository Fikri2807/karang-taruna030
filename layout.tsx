'use client'

import { useRouter, usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  LayoutDashboard,
  Briefcase,
  CalendarDays,
  Settings,
  LogOut,
  Menu,
  X,
  UserCircle
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'

const sidebarItems = [
  { name: 'Ringkasan', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Portofolio', href: '/dashboard/portofolio', icon: Briefcase },
  { name: 'Kegiatan Rutin', href: '/dashboard/kegiatan', icon: CalendarDays },
  { name: 'Anggota', href: '/dashboard/anggota', icon: UserCircle },
  { name: 'Konfigurasi Site', href: '/dashboard/config', icon: Settings },
]

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check hardcoded login status
    const isLoggedIn = localStorage.getItem('admin_logged_in') === 'true'
    if (!isLoggedIn) {
      router.push('/auth')
    } else {
      setIsLoading(false)
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem('admin_logged_in')
    router.push('/')
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner fontSize="lg" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">

      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b bg-muted/30 relative z-10">
        <span className="font-bold text-primary">Admin Panel</span>
        <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
          {isSidebarOpen ? <X /> : <Menu />}
        </Button>
      </div>

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-40 w-64 bg-muted/30 border-r transition-transform md:relative md:translate-x-0",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex flex-col h-full p-6">
          <div className="flex items-center gap-2 mb-10 px-2">
            <UserCircle className="h-8 w-8 text-primary" />
            <div className="flex flex-col">
              <span className="font-bold text-sm leading-none">Admin</span>
              <span className="text-xs text-muted-foreground mt-1">Administrator</span>
            </div>
          </div>

          <nav className="flex-grow space-y-1">
            {sidebarItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                  pathname === item.href 
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" 
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="pt-6 border-t">
            <Button
              variant="ghost"
              className="w-full justify-start text-muted-foreground hover:text-destructive hover:bg-destructive/10"
              onClick={handleLogout}
            >
              <LogOut className="h-5 w-5 mr-3" />
              Keluar
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-6 md:p-10 max-w-6xl relative z-30">
        {children}
      </main>
    </div>
  )
}
