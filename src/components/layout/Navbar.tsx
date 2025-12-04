import { Button } from "../ui/button"
import { Link } from "react-router-dom"
import { CheckCircle2 } from "lucide-react"
import { ThemeToggle } from "../theme/ThemeToggle"

export function Navbar() {
    return (
        <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                    <Link to="../" className="text-xl font-bold tracking-tight">Notely</Link>
                </div>

                <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
                    <Link to="../" className="hover:text-foreground transition-colors">Home</Link>
                    <Link to="/solutions" className="hover:text-foreground transition-colors">Solutions</Link>
                    <Link to="/Affiliates" className="hover:text-foreground transition-colors">Affiliates</Link>
                    <Link to="/pricing" className="hover:text-foreground transition-colors">Pricing</Link>
                </div>

                <div className="flex items-center gap-4">
                    <ThemeToggle />
                    <Link to="/login">
                        <Button variant="ghost" size="sm">Log in</Button>
                    </Link>
                    <Link to="/signup">
                        <Button size="sm">Sign up</Button>
                    </Link>
                </div>
            </div>
        </nav>
    )
}
