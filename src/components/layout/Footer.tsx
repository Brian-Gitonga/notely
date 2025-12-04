import { CheckCircle2 } from "lucide-react"

export function Footer() {
    return (
        <footer className="py-12 bg-background border-t">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-primary" />
                        <span className="font-semibold">Notely</span>
                    </div>

                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                        <a href="#" className="hover:text-foreground">Privacy</a>
                        <a href="#" className="hover:text-foreground">Terms</a>
                        <a href="#" className="hover:text-foreground">Twitter</a>
                        <a href="#" className="hover:text-foreground">GitHub</a>
                    </div>

                    <p className="text-sm text-muted-foreground">
                        © 2024 Notely Inc. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    )
}
