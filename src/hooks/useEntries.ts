import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { entryService } from '../services/entryService'
import { CreateEntryRequest, UpdateEntryRequest, EntryError } from '../types/entry'

// Query keys
export const entryKeys = {
  all: ['entries'] as const,
  lists: () => [...entryKeys.all, 'list'] as const,
  list: (filters: string) => [...entryKeys.lists(), { filters }] as const,
  details: () => [...entryKeys.all, 'detail'] as const,
  detail: (id: string) => [...entryKeys.details(), id] as const,
  trash: () => [...entryKeys.all, 'trash'] as const,
}

// Helper function to get error message
const getErrorMessage = (error: unknown): string => {
  if (error && typeof error === 'object' && 'response' in error) {
    const axiosError = error as any
    return axiosError.response?.data?.message || 'An error occurred'
  }
  return error instanceof Error ? error.message : 'An error occurred'
}

// Hook to get all entries
export const useEntries = () => {
  return useQuery({
    queryKey: entryKeys.lists(),
    queryFn: entryService.getEntries,
    staleTime: 1000 * 60 * 5, // 5 minutes
  })
}

// Hook to get a single entry
export const useEntry = (id: string) => {
  return useQuery({
    queryKey: entryKeys.detail(id),
    queryFn: () => entryService.getEntryById(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 5, // 5 minutes
  })
}

// Hook to get trash entries
export const useTrashEntries = () => {
  return useQuery({
    queryKey: entryKeys.trash(),
    queryFn: entryService.getTrashEntries,
    staleTime: 1000 * 60 * 5, // 5 minutes
  })
}

// Hook to create an entry
export const useCreateEntry = () => {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (entryData: CreateEntryRequest) => entryService.createEntry(entryData),
    onSuccess: (data) => {
      // Invalidate and refetch entries
      queryClient.invalidateQueries({ queryKey: entryKeys.lists() })
      // Navigate to the dashboard
      navigate('/dashboard')
    },
    onError: (error: unknown) => {
      console.error('Create entry error:', getErrorMessage(error))
    },
  })
}

// Hook to update an entry
export const useUpdateEntry = () => {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: ({ id, entryData }: { id: string; entryData: UpdateEntryRequest }) =>
      entryService.updateEntry(id, entryData),
    onSuccess: (data, variables) => {
      // Invalidate and refetch entries
      queryClient.invalidateQueries({ queryKey: entryKeys.lists() })
      // Invalidate the specific entry
      queryClient.invalidateQueries({ queryKey: entryKeys.detail(variables.id) })
      // Navigate to the dashboard
      navigate('/dashboard')
    },
    onError: (error: unknown) => {
      console.error('Update entry error:', getErrorMessage(error))
    },
  })
}

// Hook to delete an entry
export const useDeleteEntry = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => entryService.deleteEntry(id),
    onSuccess: (data, id) => {
      // Invalidate and refetch entries
      queryClient.invalidateQueries({ queryKey: entryKeys.lists() })
      // Invalidate trash entries
      queryClient.invalidateQueries({ queryKey: entryKeys.trash() })
      // Remove the specific entry from cache
      queryClient.removeQueries({ queryKey: entryKeys.detail(id) })
    },
    onError: (error: unknown) => {
      console.error('Delete entry error:', getErrorMessage(error))
    },
  })
}

// Hook to restore an entry
export const useRestoreEntry = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => entryService.restoreEntry(id),
    onSuccess: (data, id) => {
      // Invalidate and refetch entries
      queryClient.invalidateQueries({ queryKey: entryKeys.lists() })
      // Invalidate trash entries
      queryClient.invalidateQueries({ queryKey: entryKeys.trash() })
      // Invalidate the specific entry
      queryClient.invalidateQueries({ queryKey: entryKeys.detail(id) })
    },
    onError: (error: unknown) => {
      console.error('Restore entry error:', getErrorMessage(error))
    },
  })
}
