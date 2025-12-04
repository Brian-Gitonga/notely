import { Calendar, MoreVertical, Edit2, Trash2, Eye, Loader2 } from "lucide-react"
import { Button } from "../ui/button"
import { Link } from "react-router-dom"
import { useDeleteEntry } from "../../hooks/useEntries"
import { useState } from "react"

interface NoteCardProps {
    id: string
    title: string
    synopsis: string
    date: string
}

export function NoteCard({ id, title, synopsis, date }: NoteCardProps) {
    const deleteEntryMutation = useDeleteEntry()
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

    const handleDelete = () => {
        deleteEntryMutation.mutate(id)
        setShowDeleteConfirm(false)
    }

    return (
        <div className="group bg-background rounded-xl border shadow-sm hover:shadow-md transition-all duration-200 flex flex-col h-full">
            <div className="p-5 flex-1">
                <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold text-lg line-clamp-1 group-hover:text-primary transition-colors">
                        {title}
                    </h3>
                    <div className="relative">
                        <button className="text-muted-foreground hover:text-foreground p-1 rounded-md hover:bg-muted transition-colors">
                            <MoreVertical className="h-4 w-4" />
                        </button>
                    </div>
                </div>
                <p className="text-muted-foreground text-sm line-clamp-3 leading-relaxed mb-4">
                    {synopsis}
                </p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    <span>{date}</span>
                </div>
            </div>

            <div className="p-4 border-t bg-muted/20 flex items-center justify-between gap-2">
                <Link to={`/dashboard/note/${id}`} className="flex-1">
                    <Button variant="ghost" size="sm" className="w-full justify-start h-8 text-xs">
                        <Eye className="mr-2 h-3 w-3" />
                        Read
                    </Button>
                </Link>
                <div className="flex items-center gap-1">
                    <Link to={`/dashboard/edit/${id}`}>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <Edit2 className="h-3 w-3" />
                        </Button>
                    </Link>
                    <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={() => setShowDeleteConfirm(true)}
                        disabled={deleteEntryMutation.isPending}
                    >
                        {deleteEntryMutation.isPending ? (
                            <Loader2 className="h-3 w-3 animate-spin" />
                        ) : (
                            <Trash2 className="h-3 w-3" />
                        )}
                    </Button>
                </div>
            </div>

            {/* Delete Confirmation Dialog */}
            {showDeleteConfirm && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-background rounded-lg p-6 max-w-md w-full mx-4 shadow-lg">
                        <h3 className="text-lg font-semibold mb-2">Delete Note</h3>
                        <p className="text-muted-foreground mb-6">
                            Are you sure you want to delete "{title}"? This action will move the note to trash.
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
    )
}
