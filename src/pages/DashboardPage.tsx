import { DashboardLayout } from "../components/layout/DashboardLayout"
import { NoteCard } from "../components/dashboard/NoteCard"
import { Button } from "../components/ui/button"
import { Plus, Loader2, AlertCircle } from "lucide-react"
import { Link } from "react-router-dom"
import { useEntries } from "../hooks/useEntries"

export default function DashboardPage() {
    const { data: entriesData, isLoading, error, isError } = useEntries()
    const entries = entriesData?.entries || []
    const hasNotes = entries.length > 0

    // Helper function to format date
    const formatDate = (dateString: string) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: '2-digit'
        })
    }

    return (
        <DashboardLayout>
            <div className="flex flex-col gap-8">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">My Notes</h1>
                        <p className="text-muted-foreground mt-1">
                            Manage and organize your personal knowledge base.
                        </p>
                    </div>
                    <Link to="/dashboard/new">
                        <Button className="shadow-lg shadow-primary/20">
                            <Plus className="mr-2 h-4 w-4" />
                            New Entry
                        </Button>
                    </Link>
                </div>

                {/* Loading State */}
                {isLoading && (
                    <div className="flex items-center justify-center py-24">
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <Loader2 className="h-6 w-6 animate-spin" />
                            <span>Loading your notes...</span>
                        </div>
                    </div>
                )}

                {/* Error State */}
                {isError && (
                    <div className="flex flex-col items-center justify-center py-24 text-center">
                        <div className="h-16 w-16 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
                            <AlertCircle className="h-8 w-8 text-destructive" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Failed to load notes</h3>
                        <p className="text-muted-foreground max-w-sm mb-6">
                            {error instanceof Error ? error.message : 'An error occurred while loading your notes.'}
                        </p>
                        <Button onClick={() => window.location.reload()}>
                            Try Again
                        </Button>
                    </div>
                )}

                {/* Notes Grid */}
                {!isLoading && !isError && hasNotes && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {entries.map((entry) => (
                            <NoteCard
                                key={entry.id}
                                id={entry.id}
                                title={entry.title}
                                synopsis={entry.synopsis}
                                date={formatDate(entry.dateCreated)}
                            />
                        ))}
                    </div>
                )}

                {/* Empty State */}
                {!isLoading && !isError && !hasNotes && (
                    <div className="flex flex-col items-center justify-center py-24 text-center border-2 border-dashed rounded-xl bg-muted/30">
                        <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
                            <Plus className="h-8 w-8 text-muted-foreground" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">You don't have any notes yet</h3>
                        <p className="text-muted-foreground max-w-sm mb-6">
                            Create your first note to start capturing your ideas and thoughts.
                        </p>
                        <Link to="/dashboard/new">
                            <Button>Create Note</Button>
                        </Link>
                    </div>
                )}
            </div>
        </DashboardLayout>
    )
}
