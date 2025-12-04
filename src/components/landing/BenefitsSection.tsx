import { Focus, ShieldCheck, User, Zap } from "lucide-react"

const benefits = [
    {
        icon: Focus,
        title: "Stay Focused",
        description: "Clean, distraction-free interface designed to help you concentrate on one task at a time.",
    },
    {
        icon: ShieldCheck,
        title: "Never Lose Work",
        description: "Accidentally deleted a task? No problem. Restore items from the trash within 30 days.",
    },
    {
        icon: User,
        title: "Personalized Experience",
        description: "Customize your profile with an avatar and manage your personal workspace settings.",
    },
    {
        icon: Zap,
        title: "Lightning Fast",
        description: "Built with modern technology for instant interactions. No loading spinners, just speed.",
    },
]

export function BenefitsSection() {
    return (
        <section className="py-24 bg-background">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold tracking-tight mb-4">Why choose Notely?</h2>
                    <p className="text-muted-foreground text-lg">
                        Built for individuals who want to capture ideas without the clutter.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {benefits.map((benefit, index) => (
                        <div key={index} className="flex gap-6 p-6 rounded-2xl hover:bg-muted/50 transition-colors">
                            <div className="shrink-0">
                                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                                    <benefit.icon className="h-6 w-6 text-primary" />
                                </div>
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    {benefit.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
