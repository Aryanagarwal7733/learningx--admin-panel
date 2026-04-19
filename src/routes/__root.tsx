import { createRootRouteWithContext, Link, Outlet, useNavigate } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import { User, LogIn, Users as UsersIcon, LogOut } from 'lucide-react'
import { QueryClient } from '@tanstack/react-query'
import type { AuthStore } from '../auth'

interface RouterContext {
  queryClient: QueryClient
  auth: AuthStore
}

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootComponent,
})

function RootComponent() {
  const { auth } = Route.useRouteContext()
  const navigate = useNavigate()

  const handleLogout = () => {
    auth.logout()
    navigate({ to: '/login' })
  }

  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-primary p-2 rounded-lg text-primary-foreground">
              <User className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight">Admin<span className="text-primary">Panel</span></span>
          </Link>

          <div className="flex items-center gap-6">
            <Link to="/" className="text-sm font-medium transition-colors hover:text-primary [&.active]:text-primary">
              Home
            </Link>
            
            {auth.isAuthenticated && (
              <Link to="/users" className="flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary [&.active]:text-primary">
                <UsersIcon className="w-4 h-4" />
                Users
              </Link>
            )}

            <div className="h-4 w-[1px] bg-border mx-2" />
            
            {auth.isAuthenticated ? (
              <div className="flex items-center gap-4">
                <div className="flex flex-col items-end">
                  <span className="text-sm font-bold">{auth.user?.name}</span>
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">{auth.user?.role}</span>
                </div>
                <button 
                  onClick={handleLogout}
                  className="p-2 hover:bg-muted rounded-full transition-colors text-muted-foreground hover:text-red-500"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <>
                <Link to="/login" className="flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary [&.active]:text-primary">
                  <LogIn className="w-4 h-4" />
                  Login
                </Link>
                <Link 
                  to="/register" 
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-medium transition-all hover:bg-primary/90 hover:scale-105 active:scale-95"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
      <main className="container mx-auto py-8 px-4">
        <Outlet />
      </main>
      <TanStackRouterDevtools />
    </div>
  )
}
