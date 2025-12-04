export function StatsSection() {
    const stats = [
        { label: "Tasks Created", value: "10,000+" },
        { label: "Happy Users", value: "500+" },
        { label: "Uptime", value: "99.9%" },
        { label: "Team Members", value: "12+" },
    ]

    return (
        <section className="py-20 border-y bg-background">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    {stats.map((stat, index) => (
                        <div key={index}>
                            <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                                {stat.value}
                            </div>
                            <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
