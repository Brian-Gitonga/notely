import { DashboardLayout } from "../components/layout/DashboardLayout"
import { Button } from "../components/ui/button"
import { Trash2, RefreshCw, XCircle, Loader2, AlertTriangle } from "lucide-react"
import { useTrashEntries, useRestoreEntry, usePermanentDeleteEntry } from "../hooks/useTrash"
import { useState } from "react"
import { formatDistanceToNow } from "date-fns"

export default function TrashPage() {
    const { data: trashData, isLoading, error } = useTrashEntries()
    const restoreEntryMutation = useRestoreEntry()
    const permanentDeleteMutation = usePermanentDeleteEntry()
    const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null)

    const trashEntries = trashData?.entries || []
    const hasTrash = trashEntries.length > 0

    const handleRestore = (id: string) => {
        restoreEntryMutation.mutate(id)
    }

    const handlePermanentDelete = (id: string) => {
        if (confirmDeleteId === id) {
            permanentDeleteMutation.mutate(id)
            setConfirmDeleteId(null)
        } else {
            setConfirmDeleteId(id)
            // Auto-cancel confirmation after 3 seconds
            setTimeout(() => setConfirmDeleteId(null), 3000)
        }
    }

    if (isLoading) {
        return (
            <DashboardLayout>
                <div className="flex flex-col gap-8">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Trash</h1>
                        <p className="text-muted-foreground mt-1">
                            Manage your deleted notes. Items are permanently deleted after 30 days.
                        </p>
                    </div>
                    <div className="flex items-center justify-center py-24">
                        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                    </div>
                </div>
            </DashboardLayout>
        )
    }

    if (error) {
        return (
            <DashboardLayout>
                <div className="flex flex-col gap-8">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Trash</h1>
                        <p className="text-muted-foreground mt-1">
                            Manage your deleted notes. Items are permanently deleted after 30 days.
                        </p>
                    </div>
                    <div className="flex flex-col items-center justify-center py-24 text-center">
                        <AlertTriangle className="h-12 w-12 text-destructive mb-4" />
                        <h3 className="text-lg font-semibold mb-2">Failed to load trash</h3>
                        <p className="text-muted-foreground">
                            {error instanceof Error ? error.message : 'An error occurred while loading your deleted notes.'}
                        </p>
                    </div>
                </div>
            </DashboardLayout>
        )
    }

    return (
        <DashboardLayout>
            <div className="flex flex-col gap-8">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Trash</h1>
                    <p className="text-muted-foreground mt-1">
                        {trashData?.message || "Manage your deleted notes. Items are permanently deleted after 30 days."}
                    </p>
                </div>

                {/* Trash List */}
                {hasTrash ? (
                    <div className="space-y-4">
                        {trashEntries.map((entry) => (
                            <div key={entry.id} className="bg-background p-4 rounded-xl border shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div className="flex-1">
                                    <h3 className="font-semibold text-lg">{entry.title}</h3>
                                    <p className="text-muted-foreground text-sm line-clamp-2">{entry.synopsis}</p>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        Deleted {formatDistanceToNow(new Date(entry.lastUpdated), { addSuffix: true })}
                                    </p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => handleRestore(entry.id)}
                                        disabled={restoreEntryMutation.isPending}
                                    >
                                        {restoreEntryMutation.isPending && restoreEntryMutation.variables === entry.id ? (
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        ) : (
                                            <RefreshCw className="mr-2 h-4 w-4" />
                                        )}
                                        Restore
                                    </Button>
                                    <Button
                                        variant={confirmDeleteId === entry.id ? "destructive" : "outline"}
                                        size="sm"
                                        onClick={() => handlePermanentDelete(entry.id)}
                                        disabled={permanentDeleteMutation.isPending}
                                        className={confirmDeleteId === entry.id ? "animate-pulse" : ""}
                                    >
                                        {permanentDeleteMutation.isPending && permanentDeleteMutation.variables === entry.id ? (
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        ) : (
                                            <XCircle className="mr-2 h-4 w-4" />
                                        )}
                                        {confirmDeleteId === entry.id ? "Confirm Delete" : "Delete Forever"}
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-24 text-center border-2 border-dashed rounded-xl bg-muted/30">
                        <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
                            <Trash2 className="h-8 w-8 text-muted-foreground" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Trash is empty</h3>
                        <p className="text-muted-foreground max-w-sm">
                            No deleted notes found. Deleted notes will appear here.
                        </p>
                    </div>
                )}
            </div>
        </DashboardLayout>
    )
}
