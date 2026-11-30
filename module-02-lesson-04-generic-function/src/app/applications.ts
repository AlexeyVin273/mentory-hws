export type Application = {
  id: string
  status: 'new' | 'approved' | 'rejected'
}

export const applications: Application[] = [
  { id: 'request-1', status: 'new' },
  { id: 'request-2', status: 'approved' },
  { id: 'request-3', status: 'new' },
]
