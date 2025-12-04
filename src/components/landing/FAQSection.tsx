import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"
import { cn } from "../../lib/utils"

const faqs = [
    {
        question: "Is Notely really free?",
        answer: "Yes! Notely has a generous free forever plan that includes all core features. We also offer premium plans for power users.",
    },
    {
        question: "How secure is my data?",
        answer: "We take security seriously. All your data is encrypted at rest and in transit using industry-standard protocols.",
    },
    {
        question: "Can I access Notely on mobile?",
        answer: "Absolutely. Notely is fully responsive and works great on all mobile browsers. A native mobile app is coming soon!",
    },
    {
        question: "How do I restore deleted notes?",
        answer: "Deleted notes are moved to the Trash, where they stay for 30 days. You can restore them with a single click during that time.",
    },
    {
        question: "Can I share my notes?",
        answer: "Yes, you can mark specific notes as public to share them with others, or keep them private for your eyes only.",
    },
]

export function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(null)

    return (
        <section className="py-24 bg-background">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold tracking-tight mb-4">Frequently Asked Questions</h2>
                    <p className="text-muted-foreground text-lg">
                        Have a question? We're here to help.
                    </p>
                </div>

                <div className="max-w-3xl mx-auto space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="border rounded-lg overflow-hidden transition-all duration-200"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full flex items-center justify-between p-6 text-left bg-background hover:bg-muted/50 transition-colors"
                            >
                                <span className="font-semibold text-lg">{faq.question}</span>
                                {openIndex === index ? (
                                    <ChevronUp className="h-5 w-5 text-muted-foreground" />
                                ) : (
                                    <ChevronDown className="h-5 w-5 text-muted-foreground" />
                                )}
                            </button>
                            <div
                                className={cn(
                                    "overflow-hidden transition-all duration-300 ease-in-out",
                                    openIndex === index ? "max-h-48 opacity-100" : "max-h-0 opacity-0"
                                )}
                            >
                                <div className="p-6 pt-0 text-muted-foreground leading-relaxed">
                                    {faq.answer}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
