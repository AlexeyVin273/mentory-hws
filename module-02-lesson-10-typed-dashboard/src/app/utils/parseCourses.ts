import type { Course } from "../course.types"
import { validateCourses } from './validateCourses'
import { toCourse } from './toCourse'



export type ParseCoursesResult = {
  courses: Course[]
  isValid: boolean
  validationError: { path: string; message: string }
}

export function parseCourses(fixture: unknown): ParseCoursesResult {
  const validationResult = validateCourses(fixture)

  const courses = validationResult.ok ? validationResult.data.map(toCourse) : []

  return {
    courses,
    isValid: validationResult.ok,
    validationError: validationResult.ok ? { path: '', message: '' } : validationResult.error
  }
}
