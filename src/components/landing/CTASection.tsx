import { Button } from "../ui/button"
import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"

export function CTASection() {
    return (
        <section className="py-24 bg-gradient-to-br from-primary to-orange-600 text-white">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
                    Ready to supercharge your productivity?
                </h2>
                <p className="text-orange-100 text-xl max-w-2xl mx-auto mb-10">
                    Join thousands of users who are capturing ideas with Notely. Start your free account today.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/signup">
                        <Button
                            size="lg"
                            variant="secondary"
                            className="w-full sm:w-auto text-base h-12 px-8 bg-white text-primary hover:bg-orange-50"
                        >
                            Get Started Free
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </Link>
                    <Button
                        variant="outline"
                        size="lg"
                        className="w-full sm:w-auto text-base h-12 px-8 border-white text-white hover:bg-white/10 hover:text-white bg-transparent"
                    >
                        Learn More
                    </Button>
                </div>
            </div>
        </section>
    )
}
