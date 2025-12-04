export function SocialProof() {
    return (
        <section className="py-12 border-y bg-background">
            <div className="container mx-auto px-4">
                <p className="text-center text-sm font-medium text-muted-foreground mb-8">
                    TRUSTED BY TEAMS AT
                </p>
                <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale">
                    {/* Placeholder Logos using text for now */}
                    <span className="text-xl font-bold">Google</span>
                    <span className="text-xl font-bold">Microsoft</span>
                    <span className="text-xl font-bold">Amazon</span>
                    <span className="text-xl font-bold">Apple</span>
                </div>
            </div>
        </section>
    )
}
