import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/Logo"
import { ThemeToggle } from "@/components/ThemeToggle"
import { ScrollArea } from "@/components/ui/scroll-area"
import { X } from "lucide-react"

const SidebarState = React.createContext(false)
const MobileDrawerCloseContext = React.createContext<(() => void) | undefined>(undefined)

interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {
  isCollapsed?: boolean
  onToggle?: () => void
}

const Sidebar = React.forwardRef<HTMLDivElement, SidebarProps>(
  ({ className, isCollapsed = false, onToggle, children, ...props }, ref) => {
    const [localCollapsed, setLocalCollapsed] = React.useState(false)
    const [mobileOpen, setMobileOpen] = React.useState(false)
    const collapsed = onToggle ? isCollapsed : localCollapsed
    const toggle = onToggle || (() => setLocalCollapsed(value => !value))
    const closeMobile = React.useCallback(() => setMobileOpen(false), [])

    React.useEffect(() => {
      if (!mobileOpen) return
      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") setMobileOpen(false)
      }
      window.addEventListener("keydown", handleKeyDown)
      return () => window.removeEventListener("keydown", handleKeyDown)
    }, [mobileOpen])

    return (
      <>
        {/* Mobile Top Navigation Bar */}
        <div className="sticky top-0 z-40 flex h-14 w-full items-center justify-between border-b bg-white/85 px-4 backdrop-blur-md dark:bg-slate-900/85 md:hidden">
          <Logo size="sm" />
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="h-9 w-9 shrink-0"
            >
              <MenuIcon className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Slide-Over Drawer */}
        {mobileOpen && (
          <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
            <div
              className="fixed inset-0 bg-black/50 backdrop-blur-sm"
              onClick={closeMobile}
            />
            <div className="fixed inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col border-r bg-background shadow-2xl">
              <div className="flex h-14 items-center justify-between border-b px-4">
                <Logo size="sm" />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={closeMobile}
                  aria-label="Close navigation menu"
                  className="h-9 w-9 shrink-0"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <SidebarState.Provider value={false}>
                <MobileDrawerCloseContext.Provider value={closeMobile}>
                  <ScrollArea className="flex-1 px-3 py-4">
                    <nav className="space-y-2">
                      {children}
                    </nav>
                  </ScrollArea>
                </MobileDrawerCloseContext.Provider>
              </SidebarState.Provider>
            </div>
          </div>
        )}

        {/* Desktop Collapsible Sidebar */}
        <SidebarState.Provider value={collapsed}>
          <div
            ref={ref}
            className={cn(
              "hidden md:flex md:sticky md:top-0 md:h-screen w-64 shrink-0 flex-col border-r bg-background/50 backdrop-blur-sm transition-all duration-300",
              collapsed && "w-16",
              className
            )}
            {...props}
          >
            <div className={cn("flex h-16 items-center border-b px-4", collapsed ? "justify-center px-2" : "justify-between")}>
              {!collapsed && <Logo size="sm" />}
              <Button
                variant="ghost"
                size="icon"
                onClick={toggle}
                aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                className="h-8 w-8 shrink-0"
              >
                <MenuIcon className="h-4 w-4" />
              </Button>
            </div>
            <ScrollArea className="flex-1 px-3 py-4">
              <nav className="space-y-2">
                {children}
              </nav>
            </ScrollArea>
          </div>
        </SidebarState.Provider>
      </>
    )
  }
)
Sidebar.displayName = "Sidebar"

const SidebarItem = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    isActive?: boolean
    icon?: React.ReactNode
  }
>(({ className, isActive, icon, children, onClick, ...props }, ref) => {
  const collapsed = React.useContext(SidebarState)
  const closeMobile = React.useContext(MobileDrawerCloseContext)
  return (
    <Button
      ref={ref}
      aria-label={typeof children === 'string' ? children : undefined}
      title={typeof children === 'string' ? children : undefined}
      variant={isActive ? "secondary" : "ghost"}
      onClick={(event) => {
        closeMobile?.()
        onClick?.(event)
      }}
      className={cn(
        "w-full justify-start h-10 px-3 text-left font-normal",
        collapsed && "justify-center px-2",
        isActive && "bg-indigo-100 text-indigo-900 dark:bg-indigo-900 dark:text-indigo-100",
        className
      )}
      {...props}
    >
      {icon && <span className={cn("h-4 w-4 shrink-0", !collapsed && "mr-3")}>{icon}</span>}
      {!collapsed && <span className="truncate">{children}</span>}
    </Button>
  )
})
SidebarItem.displayName = "SidebarItem"

export { Sidebar, SidebarItem }

// Simple icon component for the menu button
function MenuIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M4 6h16M4 12h16M4 18h16"
      />
    </svg>
  )
}
