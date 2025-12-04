import { Navbar } from "../components/layout/Navbar"
import { Footer } from "../components/layout/Footer"
import { Button } from "../components/ui/button"
import { CheckCircle2 } from "lucide-react"
import { Link } from "react-router-dom"

export default function PricingPage() {
    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-b from-orange-50/50 via-background to-background dark:bg-none dark:bg-background font-sans antialiased">
            <Navbar />
            <main className="flex-1 py-24">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h1 className="text-4xl font-bold tracking-tight mb-4">Simple, transparent pricing</h1>
                        <p className="text-muted-foreground text-lg">
                            Choose the plan that's right for you. No hidden fees.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {/* Free Plan */}
                        <div className="bg-background p-8 rounded-2xl border shadow-sm hover:shadow-md transition-shadow flex flex-col">
                            <div className="mb-8">
                                <h3 className="text-2xl font-bold mb-2">Free</h3>
                                <p className="text-muted-foreground mb-4">Perfect for getting started</p>
                                <div className="flex items-baseline gap-1">
                                    <span className="text-4xl font-bold">$0</span>
                                    <span className="text-muted-foreground">/month</span>
                                </div>
                            </div>
                            <ul className="space-y-4 mb-8 flex-1">
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="h-5 w-5 text-primary" />
                                    <span>Unlimited notes</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="h-5 w-5 text-primary" />
                                    <span>Basic formatting</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="h-5 w-5 text-primary" />
                                    <span>Sync across devices</span>
                                </li>
                            </ul>
                            <Link to="/signup" className="w-full">
                                <Button variant="outline" className="w-full" size="lg">
                                    Get Started
                                </Button>
                            </Link>
                        </div>

                        {/* Pro Plan */}
                        <div className="bg-background p-8 rounded-2xl border-2 border-primary shadow-lg relative flex flex-col">
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                                Most Popular
                            </div>
                            <div className="mb-8">
                                <h3 className="text-2xl font-bold mb-2">Pro</h3>
                                <p className="text-muted-foreground mb-4">For power users</p>
                                <div className="flex items-baseline gap-1">
                                    <span className="text-4xl font-bold">$9</span>
                                    <span className="text-muted-foreground">/month</span>
                                </div>
                            </div>
                            <ul className="space-y-4 mb-8 flex-1">
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="h-5 w-5 text-primary" />
                                    <span>Everything in Free</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="h-5 w-5 text-primary" />
                                    <span>Unlimited history</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="h-5 w-5 text-primary" />
                                    <span>Priority support</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="h-5 w-5 text-primary" />
                                    <span>Advanced export options</span>
                                </li>
                            </ul>
                            <Link to="/signup" className="w-full">
                                <Button className="w-full" size="lg">
                                    Upgrade to Pro
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
