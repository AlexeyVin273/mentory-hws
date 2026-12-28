import type { Course } from './course.types'
import { validateCourses } from './validateCourses'

export type CacheStrategy = 'no-store' | 'revalidate'

export type Categories = Partial<Record<Course['category'], string>>

const CategoriesDictionary: Categories = {
  'frontend': 'Фронтенд',
  'fullstack': 'Фуллстэк',
  'quality': 'QA'
}

export const getCourses = async (strategy: CacheStrategy): Promise<Course[]> => {
  const apiUrl = process.env.COURSE_API_URL

  if (!apiUrl) {
    throw new Error('Не задана переменная COURSE_API_URL')
  }

  const fetchConfig: RequestInit = strategy === 'no-store'
    ? {
      cache: 'no-store'
    } : {
      next: { revalidate: 10 }
    }

  const response = await fetch(new URL('/courses', apiUrl), fetchConfig)

  if (!response.ok) {
    throw new Error(`Стенд вернул HTTP ${response.status}`)
  }

  const data: unknown = await response.json()

  const result = validateCourses(data)

  if (!result.ok) {
    throw new Error(`${result.error.path}: ${result.error.message}`)
  }

  return result.data
}

export const getCourseById = async (id: string): Promise<Course | undefined> => {
  const apiUrl = process.env.COURSE_API_URL

  if (!apiUrl) {
    throw new Error('Не задана переменная COURSE_API_URL')
  }

  const response = await fetch(new URL(`/courses/${encodeURIComponent(id)}`, apiUrl), {
    cache: 'no-store'
  })

  if (response.status === 404) {
    return undefined
  }

  if (!response.ok) {
    throw new Error(`Стенд вернул HTTP ${response.status}`)
  }

  const data: unknown = await response.json()
  const result = validateCourses([data])

  if (!result.ok) {
    throw new Error(`${result.error.path}: ${result.error.message}`)
  }

  return result.data[0]
}

export const getCategories = (courses: Course[]): Categories => {
  const categories: Categories = {}

  for(const course of courses) {
    categories[course.category] = CategoriesDictionary[course.category]
  }

  return categories
}
