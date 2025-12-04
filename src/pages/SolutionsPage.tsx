import { Navbar } from "../components/layout/Navbar"
import { Footer } from "../components/layout/Footer"
import { Button } from "../components/ui/button"
import { ArrowRight, BookOpen, Briefcase, User } from "lucide-react"
import { Link } from "react-router-dom"

export default function SolutionsPage() {
    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-b from-orange-50/50 via-background to-background dark:bg-none dark:bg-background font-sans antialiased">
            <Navbar />
            <main className="flex-1 py-24">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h1 className="text-4xl font-bold tracking-tight mb-4">Solutions for everyone</h1>
                        <p className="text-muted-foreground text-lg">
                            Whether you're a student, professional, or creative, Notely adapts to your workflow.
                        </p>
                    </div>

                    <div className="space-y-24">
                        {/* Personal Use */}
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div className="order-2 md:order-1">
                                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                                    <User className="h-6 w-6 text-primary" />
                                </div>
                                <h2 className="text-3xl font-bold mb-4">For Personal Use</h2>
                                <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                                    Capture your daily thoughts, journals, and random ideas. Keep your personal life organized and never forget a moment of inspiration.
                                </p>
                                <ul className="space-y-3 mb-8">
                                    <li className="flex items-center gap-2 text-muted-foreground">
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                        Daily journaling
                                    </li>
                                    <li className="flex items-center gap-2 text-muted-foreground">
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                        Recipe collection
                                    </li>
                                    <li className="flex items-center gap-2 text-muted-foreground">
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                        Travel planning
                                    </li>
                                </ul>
                                <Link to="/signup">
                                    <Button variant="outline">
                                        Start Personal Journal
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </Link>
                            </div>
                            <div className="order-1 md:order-2 bg-muted/50 rounded-2xl aspect-video flex items-center justify-center border">
                                <img className="w-full h-full object-cover rounded-lg" src="src/assets/landing-page.PNG" alt="" />
                            </div>
                        </div>

                        {/* Students */}
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div className="bg-muted/50 rounded-2xl aspect-video flex items-center justify-center border">
                                <span className="text-muted-foreground">Student Notes Preview</span>
                            </div>
                            <div>
                                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                                    <BookOpen className="h-6 w-6 text-primary" />
                                </div>
                                <h2 className="text-3xl font-bold mb-4">For Students</h2>
                                <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                                    Ace your exams with organized lecture notes and study guides. Create a knowledge base that grows with your education.
                                </p>
                                <ul className="space-y-3 mb-8">
                                    <li className="flex items-center gap-2 text-muted-foreground">
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                        Lecture notes
                                    </li>
                                    <li className="flex items-center gap-2 text-muted-foreground">
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                        Research organization
                                    </li>
                                    <li className="flex items-center gap-2 text-muted-foreground">
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                        Assignment tracking
                                    </li>
                                </ul>
                                <Link to="/signup">
                                    <Button variant="outline">
                                        Get Student Plan
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </Link>
                            </div>
                        </div>

                        {/* Professionals */}
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div className="order-2 md:order-1">
                                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                                    <Briefcase className="h-6 w-6 text-primary" />
                                </div>
                                <h2 className="text-3xl font-bold mb-4">For Professionals</h2>
                                <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                                    Keep meeting notes, project specs, and client details in one secure place. Share specific notes with colleagues when needed.
                                </p>
                                <ul className="space-y-3 mb-8">
                                    <li className="flex items-center gap-2 text-muted-foreground">
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                        Meeting minutes
                                    </li>
                                    <li className="flex items-center gap-2 text-muted-foreground">
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                        Project documentation
                                    </li>
                                    <li className="flex items-center gap-2 text-muted-foreground">
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                        Client requirements
                                    </li>
                                </ul>
                                <Link to="/signup">
                                    <Button variant="outline">
                                        Try Professional
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </Link>
                            </div>
                            <div className="order-1 md:order-2 bg-muted/50 rounded-2xl aspect-video flex items-center justify-center border">
                                <span className="text-muted-foreground">Professional Workspace Preview</span>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
