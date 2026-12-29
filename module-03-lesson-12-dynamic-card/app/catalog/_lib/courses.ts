import courses from '../courses.json'

export type Course = {
  id: string
  title: string
  category: string
  seats: number
  version: number
}

export const getCourses = async (): Promise<Course[]> => {
  return courses
}

export const getCourseById = async (id: string): Promise<Course | undefined> => {
  const course = courses.find(item => item.id === id)

  if (!course) return undefined

  return course
}
