export interface Entry {
  id: string
  title: string
  synopsis: string
  content: string
  isDeleted: boolean
  dateCreated: string
  lastUpdated: string
  userId: string
}

export interface CreateEntryRequest {
  title: string
  synopsis: string
  content: string
}

export interface UpdateEntryRequest {
  title?: string
  synopsis?: string
  content?: string
}

export interface CreateEntryResponse {
  message: string
  entry: Entry
}

export interface GetEntriesResponse {
  entries: Entry[]
}

export interface GetEntryResponse {
  entry: Entry
}

export interface UpdateEntryResponse {
  message: string
  entry: Entry
}

export interface DeleteEntryResponse {
  message: string
}

export interface RestoreEntryResponse {
  message: string
  entry: Entry
}

export interface EntryError {
  message: string
}
