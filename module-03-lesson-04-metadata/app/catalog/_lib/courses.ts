import { cookies } from 'next/headers'
import courses from '../courses.json'

export type Course = {
  id: string
  title: string
  category: string
  seats: number
  version: number
}

export type Categories = Record<Course['category'], string>

const CategoriesDictionary: Categories = {
  'frontend': 'Фронтенд',
  'fullstack': 'Фуллстэк',
  'quality': 'QA'
}

export const getCourses = async (): Promise<Course[]> => {
  return new Promise<Course[]>((resolve) => {
    setTimeout(() => {
      resolve(courses)
    }, 800)
  })
}

export const getCourseById = async (id: string): Promise<Course | undefined> => {
  const course = findCourseById(id)

  if (!course) return undefined

  const shouldFail = (await cookies()).get("course-error")?.value === '1'

  return new Promise<Course>((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error("Искусственный сбой загрузки"))
        return
      }

      resolve(course)
    }, 800)
  })
}

export const getCategories = (): Categories => {
  const categories: Categories = {}

  for(const course of courses) {
    categories[course.category] = CategoriesDictionary[course.category]
  }

  return categories
}

export const findCourseById = (id: string): Course | undefined => {
  return courses.find(item => item.id === id)
}
