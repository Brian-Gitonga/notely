import { Star } from "lucide-react"

const testimonials = [
    {
        name: "Sarah Johnson",
        role: "Product Manager",
        content: "Notely has completely transformed how I manage my daily notes. The interface is so clean and intuitive.",
        initials: "SJ",
    },
    {
        name: "Michael Chen",
        role: "Freelance Developer",
        content: "I've tried every note app out there. Notely is the only one that stuck. It's fast, simple, and looks great.",
        initials: "MC",
    },
    {
        name: "Emily Davis",
        role: "Creative Director",
        content: "The design is beautiful. It makes checking off tasks actually feel satisfying. Highly recommend!",
        initials: "ED",
    },
]

export function TestimonialsSection() {
    return (
        <section className="py-24 bg-muted/30">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold tracking-tight mb-4">Loved by productive people</h2>
                    <p className="text-muted-foreground text-lg">
                        Join thousands of users who are capturing ideas with Notely.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="bg-background p-8 rounded-2xl border shadow-sm">
                            <div className="flex gap-1 mb-6">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                                ))}
                            </div>
                            <p className="text-lg mb-8 leading-relaxed">"{testimonial.content}"</p>
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                                    {testimonial.initials}
                                </div>
                                <div>
                                    <p className="font-semibold">{testimonial.name}</p>
                                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
