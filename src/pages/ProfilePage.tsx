import React, { useState, useRef } from "react"
import { DashboardLayout } from "../components/layout/DashboardLayout"
import { Button } from "../components/ui/button"
import { Camera, Save, Loader2, AlertCircle, CheckCircle } from "lucide-react"
import { useProfile, useUpdateProfile, useUpdateProfileWithAvatar, useUpdatePassword } from "../hooks/useProfile"

export default function ProfilePage() {
    const { data: profileData, isLoading, error, isError } = useProfile()
    const updateProfileMutation = useUpdateProfile()
    const updateProfileWithAvatarMutation = useUpdateProfileWithAvatar()
    const updatePasswordMutation = useUpdatePassword()

    // File input ref for avatar upload
    const fileInputRef = useRef<HTMLInputElement>(null)

    // Profile form state
    const [profileForm, setProfileForm] = useState({
        firstName: '',
        lastName: '',
        username: '',
        email: ''
    })

    // Password form state
    const [passwordForm, setPasswordForm] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    })

    // Avatar state
    const [selectedAvatar, setSelectedAvatar] = useState<File | null>(null)
    const [avatarPreview, setAvatarPreview] = useState<string | null>(null)

    // Form errors
    const [profileErrors, setProfileErrors] = useState({
        firstName: '',
        lastName: '',
        username: '',
        email: ''
    })

    const [passwordErrors, setPasswordErrors] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    })

    // Success messages
    const [successMessages, setSuccessMessages] = useState({
        profile: '',
        password: ''
    })

    const user = profileData?.user

    // Initialize form with user data when loaded
    React.useEffect(() => {
        if (user) {
            setProfileForm({
                firstName: user.firstName,
                lastName: user.lastName,
                username: user.username,
                email: user.email
            })
        }
    }, [user])

    // Handle profile form changes
    const handleProfileChange = (field: keyof typeof profileForm, value: string) => {
        setProfileForm(prev => ({ ...prev, [field]: value }))
        // Clear error when user starts typing
        if (profileErrors[field]) {
            setProfileErrors(prev => ({ ...prev, [field]: '' }))
        }
        // Clear success message
        if (successMessages.profile) {
            setSuccessMessages(prev => ({ ...prev, profile: '' }))
        }
    }

    // Handle password form changes
    const handlePasswordChange = (field: keyof typeof passwordForm, value: string) => {
        setPasswordForm(prev => ({ ...prev, [field]: value }))
        // Clear error when user starts typing
        if (passwordErrors[field]) {
            setPasswordErrors(prev => ({ ...prev, [field]: '' }))
        }
        // Clear success message
        if (successMessages.password) {
            setSuccessMessages(prev => ({ ...prev, password: '' }))
        }
    }

    // Handle avatar file selection
    const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0]
        if (file) {
            // Validate file type
            if (!file.type.startsWith('image/')) {
                alert('Please select an image file')
                return
            }

            // Validate file size (5MB limit)
            if (file.size > 5 * 1024 * 1024) {
                alert('File size must be less than 5MB')
                return
            }

            setSelectedAvatar(file)

            // Create preview
            const reader = new FileReader()
            reader.onload = (e) => {
                setAvatarPreview(e.target?.result as string)
            }
            reader.readAsDataURL(file)
        }
    }

    // Trigger file input
    const triggerFileInput = () => {
        fileInputRef.current?.click()
    }

    // Validate profile form
    const validateProfileForm = () => {
        const errors = {
            firstName: '',
            lastName: '',
            username: '',
            email: ''
        }

        if (!profileForm.firstName.trim()) {
            errors.firstName = 'First name is required'
        } else if (profileForm.firstName.length < 2 || profileForm.firstName.length > 50) {
            errors.firstName = 'First name must be between 2 and 50 characters'
        }

        if (!profileForm.lastName.trim()) {
            errors.lastName = 'Last name is required'
        } else if (profileForm.lastName.length < 2 || profileForm.lastName.length > 50) {
            errors.lastName = 'Last name must be between 2 and 50 characters'
        }

        if (!profileForm.username.trim()) {
            errors.username = 'Username is required'
        } else if (profileForm.username.length < 3 || profileForm.username.length > 30) {
            errors.username = 'Username must be between 3 and 30 characters'
        } else if (!/^[a-zA-Z0-9_]+$/.test(profileForm.username)) {
            errors.username = 'Username can only contain letters, numbers, and underscores'
        }

        if (!profileForm.email.trim()) {
            errors.email = 'Email is required'
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profileForm.email)) {
            errors.email = 'Please provide a valid email address'
        }

        setProfileErrors(errors)
        return !Object.values(errors).some(error => error !== '')
    }

    // Validate password form
    const validatePasswordForm = () => {
        const errors = {
            currentPassword: '',
            newPassword: '',
            confirmPassword: ''
        }

        if (!passwordForm.currentPassword) {
            errors.currentPassword = 'Current password is required'
        }

        if (!passwordForm.newPassword) {
            errors.newPassword = 'New password is required'
        } else if (passwordForm.newPassword.length < 6) {
            errors.newPassword = 'Password must be at least 6 characters long'
        }

        if (!passwordForm.confirmPassword) {
            errors.confirmPassword = 'Please confirm your new password'
        } else if (passwordForm.newPassword !== passwordForm.confirmPassword) {
            errors.confirmPassword = 'Passwords do not match'
        }

        setPasswordErrors(errors)
        return !Object.values(errors).some(error => error !== '')
    }

    // Handle profile form submission
    const handleProfileSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        if (!validateProfileForm()) return

        // If there's a selected avatar, use the avatar upload mutation
        if (selectedAvatar) {
            const formData = new FormData()
            formData.append('firstName', profileForm.firstName.trim())
            formData.append('lastName', profileForm.lastName.trim())
            formData.append('username', profileForm.username.trim())
            formData.append('email', profileForm.email.trim())
            formData.append('avatar', selectedAvatar)

            updateProfileWithAvatarMutation.mutate(formData, {
                onSuccess: () => {
                    setSuccessMessages(prev => ({ ...prev, profile: 'Profile updated successfully!' }))
                    setSelectedAvatar(null)
                    setAvatarPreview(null)
                }
            })
        } else {
            // Update profile without avatar
            updateProfileMutation.mutate({
                firstName: profileForm.firstName.trim(),
                lastName: profileForm.lastName.trim(),
                username: profileForm.username.trim(),
                email: profileForm.email.trim()
            }, {
                onSuccess: () => {
                    setSuccessMessages(prev => ({ ...prev, profile: 'Profile updated successfully!' }))
                }
            })
        }
    }

    // Handle password form submission
    const handlePasswordSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        if (!validatePasswordForm()) return

        updatePasswordMutation.mutate({
            currentPassword: passwordForm.currentPassword,
            newPassword: passwordForm.newPassword
        }, {
            onSuccess: () => {
                setSuccessMessages(prev => ({ ...prev, password: 'Password updated successfully!' }))
                setPasswordForm({
                    currentPassword: '',
                    newPassword: '',
                    confirmPassword: ''
                })
            }
        })
    }

    // Get user initials for avatar
    const getUserInitials = () => {
        if (!user) return 'U'
        return `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase()
    }

    if (isLoading) {
        return (
            <DashboardLayout>
                <div className="max-w-2xl mx-auto">
                    <div className="flex items-center justify-center py-12">
                        <Loader2 className="h-8 w-8 animate-spin" />
                        <span className="ml-2">Loading profile...</span>
                    </div>
                </div>
            </DashboardLayout>
        )
    }

    if (isError) {
        return (
            <DashboardLayout>
                <div className="max-w-2xl mx-auto">
                    <div className="flex items-center justify-center py-12">
                        <AlertCircle className="h-8 w-8 text-destructive" />
                        <span className="ml-2 text-destructive">
                            {error instanceof Error ? error.message : 'Failed to load profile'}
                        </span>
                    </div>
                </div>
            </DashboardLayout>
        )
    }

    return (
        <DashboardLayout>
            <div className="max-w-2xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-2xl font-bold tracking-tight">Profile Settings</h1>
                    <p className="text-muted-foreground text-sm">
                        Manage your account information and preferences.
                    </p>
                </div>

                <div className="space-y-8">
                    {/* Profile Picture */}
                    <div className="bg-background p-6 rounded-xl border shadow-sm">
                        <h2 className="text-lg font-semibold mb-4">Profile Picture</h2>
                        <div className="flex items-center gap-6">
                            <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center text-3xl font-bold text-primary overflow-hidden">
                                {avatarPreview ? (
                                    <img
                                        src={avatarPreview}
                                        alt="Avatar preview"
                                        className="w-full h-full object-cover"
                                    />
                                ) : user?.avatar ? (
                                    <img
                                        src={user.avatar}
                                        alt="Current avatar"
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    getUserInitials()
                                )}
                            </div>
                            <div className="space-y-2">
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/*"
                                    onChange={handleAvatarChange}
                                    className="hidden"
                                />
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={triggerFileInput}
                                    disabled={updateProfileWithAvatarMutation.isPending}
                                >
                                    <Camera className="mr-2 h-4 w-4" />
                                    {selectedAvatar ? 'Change Photo' : 'Upload Photo'}
                                </Button>
                                <p className="text-xs text-muted-foreground">
                                    JPG, PNG or GIF. Max size of 5MB.
                                </p>
                                {selectedAvatar && (
                                    <p className="text-xs text-green-600">
                                        Selected: {selectedAvatar.name}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Personal Information */}
                    <form onSubmit={handleProfileSubmit} className="bg-background p-6 rounded-xl border shadow-sm space-y-4">
                        <h2 className="text-lg font-semibold mb-4">Personal Information</h2>

                        {/* Success Message */}
                        {successMessages.profile && (
                            <div className="p-3 bg-green-50 border border-green-200 rounded-md flex items-center">
                                <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                                <p className="text-sm text-green-800">{successMessages.profile}</p>
                            </div>
                        )}

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label htmlFor="firstName" className="text-sm font-medium leading-none">
                                    First name <span className="text-destructive">*</span>
                                </label>
                                <input
                                    id="firstName"
                                    type="text"
                                    value={profileForm.firstName}
                                    onChange={(e) => handleProfileChange('firstName', e.target.value)}
                                    className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                                        profileErrors.firstName ? 'border-destructive' : 'border-input'
                                    }`}
                                    maxLength={50}
                                />
                                {profileErrors.firstName && (
                                    <p className="text-sm text-destructive">{profileErrors.firstName}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="lastName" className="text-sm font-medium leading-none">
                                    Last name <span className="text-destructive">*</span>
                                </label>
                                <input
                                    id="lastName"
                                    type="text"
                                    value={profileForm.lastName}
                                    onChange={(e) => handleProfileChange('lastName', e.target.value)}
                                    className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                                        profileErrors.lastName ? 'border-destructive' : 'border-input'
                                    }`}
                                    maxLength={50}
                                />
                                {profileErrors.lastName && (
                                    <p className="text-sm text-destructive">{profileErrors.lastName}</p>
                                )}
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="username" className="text-sm font-medium leading-none">
                                Username <span className="text-destructive">*</span>
                            </label>
                            <input
                                id="username"
                                type="text"
                                value={profileForm.username}
                                onChange={(e) => handleProfileChange('username', e.target.value)}
                                className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                                    profileErrors.username ? 'border-destructive' : 'border-input'
                                }`}
                                maxLength={30}
                            />
                            {profileErrors.username && (
                                <p className="text-sm text-destructive">{profileErrors.username}</p>
                            )}
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium leading-none">
                                Email <span className="text-destructive">*</span>
                            </label>
                            <input
                                id="email"
                                type="email"
                                value={profileForm.email}
                                onChange={(e) => handleProfileChange('email', e.target.value)}
                                className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                                    profileErrors.email ? 'border-destructive' : 'border-input'
                                }`}
                            />
                            {profileErrors.email && (
                                <p className="text-sm text-destructive">{profileErrors.email}</p>
                            )}
                        </div>

                        {/* Error Message */}
                        {(updateProfileMutation.isError || updateProfileWithAvatarMutation.isError) && (
                            <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-md flex items-center">
                                <AlertCircle className="h-4 w-4 text-destructive mr-2" />
                                <p className="text-sm text-destructive">
                                    {updateProfileMutation.error instanceof Error
                                        ? updateProfileMutation.error.message
                                        : updateProfileWithAvatarMutation.error instanceof Error
                                        ? updateProfileWithAvatarMutation.error.message
                                        : 'Failed to update profile. Please try again.'}
                                </p>
                            </div>
                        )}

                        <div className="pt-2">
                            <Button
                                type="submit"
                                disabled={updateProfileMutation.isPending || updateProfileWithAvatarMutation.isPending}
                            >
                                {(updateProfileMutation.isPending || updateProfileWithAvatarMutation.isPending) ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Saving...
                                    </>
                                ) : (
                                    <>
                                        <Save className="mr-2 h-4 w-4" />
                                        Save Changes
                                    </>
                                )}
                            </Button>
                        </div>
                    </form>

                    {/* Password */}
                    <form onSubmit={handlePasswordSubmit} className="bg-background p-6 rounded-xl border shadow-sm space-y-4">
                        <h2 className="text-lg font-semibold mb-4">Change Password</h2>

                        {/* Success Message */}
                        {successMessages.password && (
                            <div className="p-3 bg-green-50 border border-green-200 rounded-md flex items-center">
                                <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                                <p className="text-sm text-green-800">{successMessages.password}</p>
                            </div>
                        )}

                        <div className="space-y-2">
                            <label htmlFor="currentPassword" className="text-sm font-medium leading-none">
                                Current Password <span className="text-destructive">*</span>
                            </label>
                            <input
                                id="currentPassword"
                                type="password"
                                value={passwordForm.currentPassword}
                                onChange={(e) => handlePasswordChange('currentPassword', e.target.value)}
                                className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                                    passwordErrors.currentPassword ? 'border-destructive' : 'border-input'
                                }`}
                            />
                            {passwordErrors.currentPassword && (
                                <p className="text-sm text-destructive">{passwordErrors.currentPassword}</p>
                            )}
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label htmlFor="newPassword" className="text-sm font-medium leading-none">
                                    New Password <span className="text-destructive">*</span>
                                </label>
                                <input
                                    id="newPassword"
                                    type="password"
                                    value={passwordForm.newPassword}
                                    onChange={(e) => handlePasswordChange('newPassword', e.target.value)}
                                    className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                                        passwordErrors.newPassword ? 'border-destructive' : 'border-input'
                                    }`}
                                />
                                {passwordErrors.newPassword && (
                                    <p className="text-sm text-destructive">{passwordErrors.newPassword}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="confirmPassword" className="text-sm font-medium leading-none">
                                    Confirm New Password <span className="text-destructive">*</span>
                                </label>
                                <input
                                    id="confirmPassword"
                                    type="password"
                                    value={passwordForm.confirmPassword}
                                    onChange={(e) => handlePasswordChange('confirmPassword', e.target.value)}
                                    className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                                        passwordErrors.confirmPassword ? 'border-destructive' : 'border-input'
                                    }`}
                                />
                                {passwordErrors.confirmPassword && (
                                    <p className="text-sm text-destructive">{passwordErrors.confirmPassword}</p>
                                )}
                            </div>
                        </div>

                        {/* Error Message */}
                        {updatePasswordMutation.isError && (
                            <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-md flex items-center">
                                <AlertCircle className="h-4 w-4 text-destructive mr-2" />
                                <p className="text-sm text-destructive">
                                    {updatePasswordMutation.error instanceof Error
                                        ? updatePasswordMutation.error.message
                                        : 'Failed to update password. Please try again.'}
                                </p>
                            </div>
                        )}

                        <div className="pt-2">
                            <Button
                                type="submit"
                                variant="outline"
                                disabled={updatePasswordMutation.isPending}
                            >
                                {updatePasswordMutation.isPending ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Updating...
                                    </>
                                ) : (
                                    'Update Password'
                                )}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </DashboardLayout>
    )
}
