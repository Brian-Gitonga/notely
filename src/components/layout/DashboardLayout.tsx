import { ReactNode } from "react"
import { Link, useLocation } from "react-router-dom"
import { Button } from "../ui/button"
import {
    LayoutDashboard,
    PlusCircle,
    User,
    Trash2,
    LogOut,
    CheckCircle2,
    Menu,
    X
} from "lucide-react"
import { useState } from "react"
import { ThemeToggle } from "../theme/ThemeToggle"
import { useAuth } from "../../contexts/AuthContext"
import { useLogout } from "../../hooks/useAuth"

interface DashboardLayoutProps {
    children: ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)
    const location = useLocation()
    const { user } = useAuth()
    const logoutMutation = useLogout()

    const navItems = [
        { icon: LayoutDashboard, label: "My Notes", href: "/dashboard" },
        { icon: PlusCircle, label: "New Entry", href: "/dashboard/new" },
        { icon: User, label: "Profile", href: "/dashboard/profile" },
        { icon: Trash2, label: "Trash", href: "/dashboard/trash" },
    ]

    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen)

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-background flex">
            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 md:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={`
                fixed md:sticky top-0 left-0 z-50 h-screen w-64 bg-background border-r transition-transform duration-200 ease-in-out
                ${isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
            `}>
                <div className="flex flex-col h-full">
                    {/* Logo */}
                    <div className="h-16 flex items-center px-6 border-b">
                        <Link to="/" className="flex items-center gap-2">
                            <CheckCircle2 className="h-6 w-6 text-primary" />
                            <span className="text-xl font-bold tracking-tight">Notely</span>
                        </Link>
                        <button
                            className="ml-auto md:hidden"
                            onClick={() => setIsSidebarOpen(false)}
                        >
                            <X className="h-5 w-5 text-muted-foreground" />
                        </button>
                    </div>

                    {/* User Info */}
                    <div className="p-6 border-b bg-muted/30">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                                {user ? `${user.firstName[0]}${user.lastName[0]}` : 'U'}
                            </div>
                            <div className="overflow-hidden">
                                <p className="font-medium truncate">
                                    {user ? `${user.firstName} ${user.lastName}` : 'User'}
                                </p>
                                <p className="text-xs text-muted-foreground truncate">
                                    {user?.email || 'user@example.com'}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                        {navItems.map((item) => {
                            const isActive = location.pathname === item.href
                            return (
                                <Link
                                    key={item.href}
                                    to={item.href}
                                    className={`
                                        flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors
                                        ${isActive
                                            ? "bg-primary/10 text-primary"
                                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                        }
                                    `}
                                >
                                    <item.icon className="h-4 w-4" />
                                    {item.label}
                                </Link>
                            )
                        })}
                    </nav>

                    {/* Logout */}
                    <div className="p-4 border-t space-y-2">
                        <div className="flex items-center justify-between px-2">
                            <span className="text-sm font-medium text-muted-foreground">Theme</span>
                            <ThemeToggle />
                        </div>
                        <Button
                            variant="ghost"
                            className="w-full justify-start text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                            onClick={() => logoutMutation.mutate()}
                            disabled={logoutMutation.isPending}
                        >
                            <LogOut className="mr-2 h-4 w-4" />
                            {logoutMutation.isPending ? 'Logging out...' : 'Log out'}
                        </Button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Mobile Header */}
                <header className="h-16 md:hidden border-b bg-background flex items-center px-4 sticky top-0 z-30">
                    <button onClick={toggleSidebar}>
                        <Menu className="h-6 w-6 text-muted-foreground" />
                    </button>
                    <span className="ml-4 font-semibold">Dashboard</span>
                </header>

                <main className="flex-1 p-4 md:p-8 overflow-y-auto">
                    <div className="max-w-5xl mx-auto">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    )
}
