export const categories = ['frontend', 'fullstack', 'quality'] as const

type CourseCategory = (typeof categories)[number]

export type Course = {
  id: string
  title: string
  category: CourseCategory
  seats: number
  version: number
}

export type CourseDraft = {
  title: string
  seats: string
}

export type CourseFormErrors = Partial<Record<keyof CourseDraft, string>>

const categorySet: ReadonlySet<string> = new Set(categories)

export function isCategory(value: unknown): value is CourseCategory {
  return typeof value === 'string' && categorySet.has(value)
}
