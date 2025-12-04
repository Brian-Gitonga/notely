import { DashboardLayout } from "../components/layout/DashboardLayout"
import { Button } from "../components/ui/button"
import { ArrowLeft, Edit2, Trash2, Loader2, AlertCircle } from "lucide-react"
import { Link, useParams, useNavigate } from "react-router-dom"
import { useEntry, useDeleteEntry } from "../hooks/useEntries"
import { useState } from "react"

export default function NoteViewPage() {
    const { id } = useParams<{ id: string }>()
    const navigate = useNavigate()
    const { data: entryData, isLoading, error, isError } = useEntry(id!)
    const deleteEntryMutation = useDeleteEntry()
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

    const entry = entryData?.entry

    const handleDelete = () => {
        if (id) {
            deleteEntryMutation.mutate(id, {
                onSuccess: () => {
                    navigate('/dashboard')
                }
            })
        }
        setShowDeleteConfirm(false)
    }

    // Helper function to format date
    const formatDate = (dateString: string) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    return (
        <DashboardLayout>
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="flex items-center gap-4 mb-8">
                    <Link to="/dashboard">
                        <Button variant="ghost" size="icon">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div className="flex-1">
                        <h1 className="text-2xl font-bold tracking-tight">Note Details</h1>
                        <p className="text-muted-foreground text-sm">
                            View your note content and details.
                        </p>
                    </div>
                    {entry && (
                        <div className="flex items-center gap-2">
                            <Link to={`/dashboard/edit/${entry.id}`}>
                                <Button variant="outline" size="sm">
                                    <Edit2 className="mr-2 h-4 w-4" />
                                    Edit
                                </Button>
                            </Link>
                            <Button
                                variant="outline"
                                size="sm"
                                className="text-destructive hover:text-destructive"
                                onClick={() => setShowDeleteConfirm(true)}
                                disabled={deleteEntryMutation.isPending}
                            >
                                {deleteEntryMutation.isPending ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Deleting...
                                    </>
                                ) : (
                                    <>
                                        <Trash2 className="mr-2 h-4 w-4" />
                                        Delete
                                    </>
                                )}
                            </Button>
                        </div>
                    )}
                </div>

                {/* Loading State */}
                {isLoading && (
                    <div className="flex items-center justify-center py-24">
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <Loader2 className="h-6 w-6 animate-spin" />
                            <span>Loading note...</span>
                        </div>
                    </div>
                )}

                {/* Error State */}
                {isError && (
                    <div className="flex flex-col items-center justify-center py-24 text-center">
                        <div className="h-16 w-16 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
                            <AlertCircle className="h-8 w-8 text-destructive" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Note not found</h3>
                        <p className="text-muted-foreground max-w-sm mb-6">
                            {error instanceof Error ? error.message : 'The note you are looking for could not be found.'}
                        </p>
                        <Link to="/dashboard">
                            <Button>Back to Notes</Button>
                        </Link>
                    </div>
                )}

                {/* Note Content */}
                {entry && !isLoading && !isError && (
                    <div className="bg-background rounded-xl border shadow-sm">
                        <div className="p-8">
                            {/* Title */}
                            <h1 className="text-3xl font-bold mb-4">{entry.title}</h1>
                            
                            {/* Meta Information */}
                            <div className="flex items-center gap-6 text-sm text-muted-foreground mb-8 pb-6 border-b">
                                <div>
                                    <span className="font-medium">Created:</span> {formatDate(entry.dateCreated)}
                                </div>
                                <div>
                                    <span className="font-medium">Last Updated:</span> {formatDate(entry.lastUpdated)}
                                </div>
                            </div>

                            {/* Synopsis */}
                            <div className="mb-8">
                                <h2 className="text-lg font-semibold mb-3">Synopsis</h2>
                                <p className="text-muted-foreground leading-relaxed bg-muted/30 p-4 rounded-lg">
                                    {entry.synopsis}
                                </p>
                            </div>

                            {/* Content */}
                            <div>
                                <h2 className="text-lg font-semibold mb-3">Content</h2>
                                <div className="prose prose-neutral dark:prose-invert max-w-none">
                                    <div className="whitespace-pre-wrap leading-relaxed">
                                        {entry.content}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Delete Confirmation Dialog */}
                {showDeleteConfirm && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                        <div className="bg-background rounded-lg p-6 max-w-md w-full mx-4 shadow-lg">
                            <h3 className="text-lg font-semibold mb-2">Delete Note</h3>
                            <p className="text-muted-foreground mb-6">
                                Are you sure you want to delete "{entry?.title}"? This action will move the note to trash.
                            </p>
                            <div className="flex justify-end gap-3">
                                <Button
                                    variant="outline"
                                    onClick={() => setShowDeleteConfirm(false)}
                                    disabled={deleteEntryMutation.isPending}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    variant="destructive"
                                    onClick={handleDelete}
                                    disabled={deleteEntryMutation.isPending}
                                >
                                    {deleteEntryMutation.isPending ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            Deleting...
                                        </>
                                    ) : (
                                        'Delete'
                                    )}
                                </Button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </DashboardLayout>
    )
}
