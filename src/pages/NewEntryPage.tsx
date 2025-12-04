import { DashboardLayout } from "../components/layout/DashboardLayout"
import { Button } from "../components/ui/button"
import { ArrowLeft, Save, Loader2 } from "lucide-react"
import { Link } from "react-router-dom"
import { useCreateEntry } from "../hooks/useEntries"
import { useState } from "react"

export default function NewEntryPage() {
    const createEntryMutation = useCreateEntry()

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

        if (!validateForm()) return

        createEntryMutation.mutate({
            title: formData.title.trim(),
            synopsis: formData.synopsis.trim(),
            content: formData.content.trim()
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
                        <h1 className="text-2xl font-bold tracking-tight">Create New Entry</h1>
                        <p className="text-muted-foreground text-sm">
                            Capture your thoughts and ideas.
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6 bg-background p-8 rounded-xl border shadow-sm">
                    <div className="space-y-2">
                        <label htmlFor="title" className="text-sm font-medium leading-none">
                            Title <span className="text-destructive">*</span>
                        </label>
                        <input
                            id="title"
                            type="text"
                            value={formData.title}
                            onChange={(e) => handleInputChange('title', e.target.value)}
                            placeholder="Enter a descriptive title..."
                            className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                                errors.title ? 'border-destructive' : 'border-input'
                            }`}
                            maxLength={255}
                        />
                        {errors.title && (
                            <p className="text-sm text-destructive">{errors.title}</p>
                        )}
                        <p className="text-xs text-muted-foreground">
                            {formData.title.length}/255 characters
                        </p>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="synopsis" className="text-sm font-medium leading-none">
                            Synopsis <span className="text-destructive">*</span>
                        </label>
                        <textarea
                            id="synopsis"
                            value={formData.synopsis}
                            onChange={(e) => handleInputChange('synopsis', e.target.value)}
                            placeholder="Brief summary of your note..."
                            className={`flex w-full rounded-md border px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none ${
                                errors.synopsis ? 'border-destructive' : 'border-input'
                            }`}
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

                    <div className="space-y-2">
                        <label htmlFor="content" className="text-sm font-medium leading-none">
                            Content <span className="text-destructive">*</span>
                        </label>
                        <textarea
                            id="content"
                            value={formData.content}
                            onChange={(e) => handleInputChange('content', e.target.value)}
                            placeholder="Start writing your note here..."
                            className={`flex min-h-[300px] w-full rounded-md border px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-y ${
                                errors.content ? 'border-destructive' : 'border-input'
                            }`}
                        />
                        {errors.content && (
                            <p className="text-sm text-destructive">{errors.content}</p>
                        )}
                    </div>

                    <div className="flex justify-end gap-4 pt-4">
                        <Link to="/dashboard">
                            <Button variant="outline" type="button">Cancel</Button>
                        </Link>
                        <Button
                            type="submit"
                            disabled={createEntryMutation.isPending}
                        >
                            {createEntryMutation.isPending ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Creating...
                                </>
                            ) : (
                                <>
                                    <Save className="mr-2 h-4 w-4" />
                                    Save Note
                                </>
                            )}
                        </Button>
                    </div>

                    {/* Error Message */}
                    {createEntryMutation.isError && (
                        <div className="mt-4 p-3 bg-destructive/10 border border-destructive/20 rounded-md">
                            <p className="text-sm text-destructive">
                                {createEntryMutation.error instanceof Error
                                    ? createEntryMutation.error.message
                                    : 'Failed to create note. Please try again.'}
                            </p>
                        </div>
                    )}
                </form>
            </div>
        </DashboardLayout>
    )
}
