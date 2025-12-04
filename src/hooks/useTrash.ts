import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { entryService } from '../services/entryService'
import { toast } from 'sonner'

// Query keys for trash operations
export const trashKeys = {
  all: ['trash'] as const,
  entries: () => [...trashKeys.all, 'entries'] as const,
}

// Hook to get trash entries
export const useTrashEntries = () => {
  return useQuery({
    queryKey: trashKeys.entries(),
    queryFn: () => entryService.getTrashEntries(),
    staleTime: 1000 * 60 * 2, // 2 minutes
    retry: 1,
  })
}

// Hook to restore an entry from trash
export const useRestoreEntry = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => entryService.restoreEntry(id),
    onSuccess: (data) => {
      // Invalidate and refetch trash entries
      queryClient.invalidateQueries({ queryKey: trashKeys.entries() })
      // Also invalidate regular entries since the restored entry should appear there
      queryClient.invalidateQueries({ queryKey: ['entries'] })
      
      toast.success(data.message || 'Entry restored successfully')
    },
    onError: (error: any) => {
      const message = error?.response?.data?.message || 'Failed to restore entry'
      toast.error(message)
    },
  })
}

// Hook to permanently delete an entry
export const usePermanentDeleteEntry = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => entryService.permanentDeleteEntry(id),
    onSuccess: (data) => {
      // Invalidate and refetch trash entries
      queryClient.invalidateQueries({ queryKey: trashKeys.entries() })
      
      toast.success(data.message || 'Entry permanently deleted')
    },
    onError: (error: any) => {
      const message = error?.response?.data?.message || 'Failed to permanently delete entry'
      toast.error(message)
    },
  })
}

// Hook to soft delete an entry (move to trash)
export const useSoftDeleteEntry = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => entryService.deleteEntry(id),
    onSuccess: (data) => {
      // Invalidate regular entries (entry should disappear from main list)
      queryClient.invalidateQueries({ queryKey: ['entries'] })
      // Also invalidate trash entries (entry should appear in trash)
      queryClient.invalidateQueries({ queryKey: trashKeys.entries() })
      
      toast.success(data.message || 'Entry moved to trash')
    },
    onError: (error: any) => {
      const message = error?.response?.data?.message || 'Failed to delete entry'
      toast.error(message)
    },
  })
}
