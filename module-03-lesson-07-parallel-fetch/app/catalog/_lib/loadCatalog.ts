import type { Course } from './course.types'
import { getCourses, getCourseById } from './courses'

export type CatalogData = {
  courses: Course[]
  course: Course | null
}

const createTimer = (strategy: string) => {
  const start = performance.now()

  return (message: string) => {
    const elapsed = Math.round(performance.now() - start)

    console.log(`[${strategy}] ${elapsed} мс — ${message}`)
  }
}

const measureRequest = async <T>(
  name: string,
  request: () => Promise<T>,
  log: (message: string) => void
): Promise<T> => {
  log(`Начало запроса ${name}`)

  const result = await request()

  log(`Завершение запроса ${name}`)

  return result
}

export const loadCatalogSequential = async (): Promise<CatalogData> => {
  const log = createTimer('sequential')

  const courses = await measureRequest(
    'списка',
    getCourses,
    log
  )

  const course = await measureRequest(
    'карточки',
    () => getCourseById('react'),
    log
  )

  if (!course) {
    throw new Error('Не удалось получить рекомендуемый курс')
  }

  log('Загрузка завершена')

  return {
    courses,
    course
  }
}

export const loadCatalogParallel = async (): Promise<CatalogData> => {
  const log = createTimer('parallel')

  const [courses, course] = await Promise.all([
    measureRequest('списка', getCourses, log),
    measureRequest('карточки', () => getCourseById('react'), log)
  ])

  if (!course) {
    throw new Error('Не удалось получить рекомендуемый курс')
  }

  log('Загрузка завершена')

  return {
    courses,
    course
  }
}
