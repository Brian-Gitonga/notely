import { Navbar } from "../components/layout/Navbar"
import { HeroSection } from "../components/landing/HeroSection"
import { SocialProof } from "../components/landing/SocialProof"
import { ProductPreview } from "../components/landing/ProductPreview"
import { FeatureSection } from "../components/landing/FeatureSection"
import { HowItWorks } from "../components/landing/HowItWorks"
import { BenefitsSection } from "../components/landing/BenefitsSection"
import { TestimonialsSection } from "../components/landing/TestimonialsSection"
import { StatsSection } from "../components/landing/StatsSection"
import { FAQSection } from "../components/landing/FAQSection"
import { CTASection } from "../components/landing/CTASection"
import { Footer } from "../components/layout/Footer"

export default function LandingPage() {
    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-b from-orange-50/50 via-background to-background dark:bg-none dark:bg-background font-sans antialiased">
            <Navbar />
            <main className="flex-1">
                <HeroSection />
                <SocialProof />
                <ProductPreview />
                <FeatureSection />
                <HowItWorks />
                <BenefitsSection />
                <TestimonialsSection />
                <StatsSection />
                <FAQSection />
                <CTASection />
            </main>
            <Footer />
        </div>
    )
}
