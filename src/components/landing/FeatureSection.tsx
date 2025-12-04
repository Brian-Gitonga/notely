import { CheckSquare, Users, Zap } from "lucide-react"

const features = [
    {
        icon: CheckSquare,
        title: "Rich Text Editing",
        description: "Format your notes with ease. Bold, italics, lists, and more to express your ideas clearly.",
    },
    {
        icon: Users,
        title: "Secure Storage",
        description: "Your notes are safe with us. Encrypted and stored securely so you never lose a thought.",
    },
    {
        icon: Zap,
        title: "Trash & Recovery",
        description: "Accidentally deleted a note? Restore it from the trash within 30 days.",
    },
]

export function FeatureSection() {
    return (
        <section id="features" className="py-24 bg-muted/30">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold tracking-tight mb-4">Everything you need to capture ideas</h2>
                    <p className="text-muted-foreground text-lg">
                        Notely gives you the tools to create your perfect personal knowledge base.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="bg-background p-8 rounded-2xl border shadow-sm hover:shadow-md transition-shadow">
                            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                                <feature.icon className="h-6 w-6 text-primary" />
                            </div>
                            <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
