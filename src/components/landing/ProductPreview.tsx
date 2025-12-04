

export function ProductPreview() {
    return (
        <section className="py-24 overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="relative max-w-5xl mx-auto">
                    {/* Background Gradient Blob */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-[120%] h-[120%] bg-orange-100/40 rounded-full blur-3xl opacity-50 pointer-events-none" />

                    <div className="rounded-xl border bg-background/50 backdrop-blur-sm shadow-2xl overflow-hidden p-2 md:p-4">
                        <div className="rounded-lg overflow-hidden bg-muted/50 aspect-video flex items-center justify-center border relative">
                            <img
                                src="/src/assets/landing-page.PNG"
                                alt="Notely Dashboard"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                    {/* Floating Elements (Decorative) */}
                    <div className="absolute -right-12 top-1/4 bg-background p-4 rounded-lg shadow-xl border hidden lg:block animate-bounce duration-[3000ms]">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold">✓</div>
                            <div>
                                <p className="text-sm font-semibold">Note Saved</p>
                                <p className="text-xs text-muted-foreground">Just now</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
