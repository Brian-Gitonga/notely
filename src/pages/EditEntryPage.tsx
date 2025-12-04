import { DashboardLayout } from "../components/layout/DashboardLayout"
import { Button } from "../components/ui/button"
import { ArrowLeft, Save, Loader2, AlertCircle } from "lucide-react"
import { Link, useParams } from "react-router-dom"
import { useEntry, useUpdateEntry } from "../hooks/useEntries"
import { useState, useEffect } from "react"

export default function EditEntryPage() {
    const { id } = useParams<{ id: string }>()
    const { data: entryData, isLoading: isLoadingEntry, error: entryError, isError: isEntryError } = useEntry(id!)
    const updateEntryMutation = useUpdateEntry()

    const entry = entryData?.entry

    // Form state
    const [formData, setFormData] = useState({
        title: '',
        synopsis: '',
        content: ''
    })

    const [errors, setErrors] = useState({
        title: '',
        synopsis: '',
        content: ''
    })

    // Populate form when entry data is loaded
    useEffect(() => {
        if (entry) {
            setFormData({
                title: entry.title,
                synopsis: entry.synopsis,
                content: entry.content
            })
        }
    }, [entry])

    // Handle input changes
    const handleInputChange = (field: keyof typeof formData, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }))
        // Clear error when user starts typing
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }))
        }
    }

    // Validate form
    const validateForm = () => {
        const newErrors = {
            title: '',
            synopsis: '',
            content: ''
        }

        if (!formData.title.trim()) {
            newErrors.title = 'Title is required'
        } else if (formData.title.length > 255) {
            newErrors.title = 'Title must be at most 255 characters'
        }

        if (!formData.synopsis.trim()) {
            newErrors.synopsis = 'Synopsis is required'
        } else if (formData.synopsis.length > 500) {
            newErrors.synopsis = 'Synopsis must be at most 500 characters'
        }

        if (!formData.content.trim()) {
            newErrors.content = 'Content is required'
        }

        setErrors(newErrors)
        return !Object.values(newErrors).some(error => error !== '')
    }

    // Handle form submission
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        
        if (!validateForm() || !id) return

        updateEntryMutation.mutate({
            id,
            entryData: {
                title: formData.title.trim(),
                synopsis: formData.synopsis.trim(),
                content: formData.content.trim()
            }
        })
    }

    return (
        <DashboardLayout>
            <div className="max-w-3xl mx-auto">
                <div className="flex items-center gap-4 mb-8">
                    <Link to="/dashboard">
                        <Button variant="ghost" size="icon">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Edit Entry</h1>
                        <p className="text-muted-foreground text-sm">
                            Update your note content and details.
                        </p>
                    </div>
                </div>

                {/* Loading State */}
                {isLoadingEntry && (
                    <div className="flex items-center justify-center py-24">
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <Loader2 className="h-6 w-6 animate-spin" />
                            <span>Loading note...</span>
                        </div>
                    </div>
                )}

                {/* Error State */}
                {isEntryError && (
                    <div className="flex flex-col items-center justify-center py-24 text-center">
                        <div className="h-16 w-16 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
                            <AlertCircle className="h-8 w-8 text-destructive" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Note not found</h3>
                        <p className="text-muted-foreground max-w-sm mb-6">
                            {entryError instanceof Error ? entryError.message : 'The note you are trying to edit could not be found.'}
                        </p>
                        <Link to="/dashboard">
                            <Button>Back to Notes</Button>
                        </Link>
                    </div>
                )}

                {/* Edit Form */}
                {entry && !isLoadingEntry && !isEntryError && (
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="bg-background rounded-xl border shadow-sm p-6">
                            {/* Title Field */}
                            <div className="space-y-2">
                                <label htmlFor="title" className="text-sm font-medium">
                                    Title <span className="text-destructive">*</span>
                                </label>
                                <input
                                    id="title"
                                    type="text"
                                    value={formData.title}
                                    onChange={(e) => handleInputChange('title', e.target.value)}
                                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent ${
                                        errors.title ? 'border-destructive' : 'border-input'
                                    }`}
                                    placeholder="Enter note title..."
                                    maxLength={255}
                                />
                                {errors.title && (
                                    <p className="text-sm text-destructive">{errors.title}</p>
                                )}
                                <p className="text-xs text-muted-foreground">
                                    {formData.title.length}/255 characters
                                </p>
                            </div>

                            {/* Synopsis Field */}
                            <div className="space-y-2">
                                <label htmlFor="synopsis" className="text-sm font-medium">
                                    Synopsis <span className="text-destructive">*</span>
                                </label>
                                <textarea
                                    id="synopsis"
                                    value={formData.synopsis}
                                    onChange={(e) => handleInputChange('synopsis', e.target.value)}
                                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none ${
                                        errors.synopsis ? 'border-destructive' : 'border-input'
                                    }`}
                                    placeholder="Brief description of your note..."
                                    rows={3}
                                    maxLength={500}
                                />
                                {errors.synopsis && (
                                    <p className="text-sm text-destructive">{errors.synopsis}</p>
                                )}
                                <p className="text-xs text-muted-foreground">
                                    {formData.synopsis.length}/500 characters
                                </p>
                            </div>

                            {/* Content Field */}
                            <div className="space-y-2">
                                <label htmlFor="content" className="text-sm font-medium">
                                    Content <span className="text-destructive">*</span>
                                </label>
                                <textarea
                                    id="content"
                                    value={formData.content}
                                    onChange={(e) => handleInputChange('content', e.target.value)}
                                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none ${
                                        errors.content ? 'border-destructive' : 'border-input'
                                    }`}
                                    placeholder="Write your note content here..."
                                    rows={12}
                                />
                                {errors.content && (
                                    <p className="text-sm text-destructive">{errors.content}</p>
                                )}
                            </div>

                            {/* Form Actions */}
                            <div className="flex justify-end gap-4 pt-4">
                                <Link to="/dashboard">
                                    <Button variant="outline" type="button">Cancel</Button>
                                </Link>
                                <Button
                                    type="submit"
                                    disabled={updateEntryMutation.isPending}
                                >
                                    {updateEntryMutation.isPending ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            Updating...
                                        </>
                                    ) : (
                                        <>
                                            <Save className="mr-2 h-4 w-4" />
                                            Update Note
                                        </>
                                    )}
                                </Button>
                            </div>

                            {/* Error Message */}
                            {updateEntryMutation.isError && (
                                <div className="mt-4 p-3 bg-destructive/10 border border-destructive/20 rounded-md">
                                    <p className="text-sm text-destructive">
                                        {updateEntryMutation.error instanceof Error
                                            ? updateEntryMutation.error.message
                                            : 'Failed to update note. Please try again.'}
                                    </p>
                                </div>
                            )}
                        </div>
                    </form>
                )}
            </div>
        </DashboardLayout>
    )
}
