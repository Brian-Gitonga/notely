import { UserPlus, PlusCircle, CheckCircle } from "lucide-react"

const steps = [
    {
        icon: UserPlus,
        title: "Create Account",
        description: "Sign up for free in seconds. No credit card required.",
    },
    {
        icon: PlusCircle,
        title: "Create Notes",
        description: "Capture your thoughts, ideas, and lists in a beautiful editor.",
    },
    {
        icon: CheckCircle,
        title: "Manage & Organize",
        description: "Keep your notes organized and easily accessible whenever you need them.",
    },
]

export function HowItWorks() {
    return (
        <section className="py-24 bg-muted/30">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold tracking-tight mb-4">How Notely Works</h2>
                    <p className="text-muted-foreground text-lg">
                        Get started with Notely in three simple steps.
                    </p>
                </div>

                <div className="relative grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {/* Connecting Line (Desktop only) */}
                    <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-border -z-10" />

                    {steps.map((step, index) => (
                        <div key={index} className="flex flex-col items-center text-center relative">
                            <div className="w-24 h-24 rounded-full bg-background border-4 border-muted flex items-center justify-center mb-6 shadow-sm relative z-10">
                                <step.icon className="h-10 w-10 text-primary" />
                                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm border-2 border-background">
                                    {index + 1}
                                </div>
                            </div>
                            <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                            <p className="text-muted-foreground leading-relaxed max-w-xs">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
