import type { Course } from './course.types'
import { validateCourses } from './validateCourses'

export type Categories = Partial<Record<Course['category'], string>>

const CategoriesDictionary: Categories = {
  'frontend': 'Фронтенд',
  'fullstack': 'Фуллстэк',
  'quality': 'QA'
}

export const getCourses = async (): Promise<Course[]> => {
  const apiUrl = process.env.COURSE_API_URL

  if (!apiUrl) {
    throw new Error('Не задана переменная COURSE_API_URL')
  }

  const url = new URL('/courses', apiUrl)

  url.searchParams.set('delay', '700')

  const response = await fetch(url, {
    cache: 'no-store'
  })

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

  const url = new URL(`/courses/${encodeURIComponent(id)}`, apiUrl)

  url.searchParams.set('delay', '700')

  const response = await fetch(url, {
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
