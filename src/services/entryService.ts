import api from './api'
import { 
  CreateEntryRequest, 
  CreateEntryResponse, 
  GetEntriesResponse, 
  GetEntryResponse, 
  UpdateEntryRequest, 
  UpdateEntryResponse, 
  DeleteEntryResponse,
  RestoreEntryResponse 
} from '../types/entry'

export const entryService = {
  // Create a new entry
  createEntry: async (entryData: CreateEntryRequest): Promise<CreateEntryResponse> => {
    const response = await api.post<CreateEntryResponse>('/entries', entryData)
    return response.data
  },

  // Get all entries for the user
  getEntries: async (): Promise<GetEntriesResponse> => {
    const response = await api.get<GetEntriesResponse>('/entries')
    return response.data
  },

  // Get a specific entry by ID
  getEntryById: async (id: string): Promise<GetEntryResponse> => {
    const response = await api.get<GetEntryResponse>(`/entry/${id}`)
    return response.data
  },

  // Update an entry
  updateEntry: async (id: string, entryData: UpdateEntryRequest): Promise<UpdateEntryResponse> => {
    const response = await api.patch<UpdateEntryResponse>(`/entry/${id}`, entryData)
    return response.data
  },

  // Delete an entry (soft delete)
  deleteEntry: async (id: string): Promise<DeleteEntryResponse> => {
    const response = await api.delete<DeleteEntryResponse>(`/entry/${id}`)
    return response.data
  },

  // Get trash entries
  getTrashEntries: async (): Promise<GetEntriesResponse> => {
    const response = await api.get<GetEntriesResponse>('/entries/trash')
    return response.data
  },

  // Restore a deleted entry
  restoreEntry: async (id: string): Promise<RestoreEntryResponse> => {
    const response = await api.patch<RestoreEntryResponse>(`/entry/restore/${id}`)
    return response.data
  },

  // Permanently delete an entry
  permanentDeleteEntry: async (id: string): Promise<DeleteEntryResponse> => {
    const response = await api.delete<DeleteEntryResponse>(`/entry/permanent/${id}`)
    return response.data
  },
}
