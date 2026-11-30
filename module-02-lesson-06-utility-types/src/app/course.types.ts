export type Course = {
  id: string
  title: string
  category: string
  seats: number
  version: number
}

export type CoursePreview = Pick<Course, 'id' | 'title' | 'category' | 'seats'>

export type CourseEdit = Partial<Pick<Course, 'title' | 'seats'>>
