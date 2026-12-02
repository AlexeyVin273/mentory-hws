import { isCategory, categories, type CourseDTO } from '../course.types'

export type ValidationResult =
  | { ok: true; data: CourseDTO[] }
  | { ok: false; error: { path: string; message: string } }

export function validateCourses(value: unknown): ValidationResult {
  if (!Array.isArray(value)) {
    return {
      ok: false,
      error: {
        path: '$',
        message: 'Переданное значение не является массивом',
      }
    }
  }

  const items: unknown[] = value
  const validatedCourses: CourseDTO[] = []

  for (const [index, courseDTO] of items.entries()) {
    if (typeof courseDTO !== 'object' || courseDTO === null || Array.isArray(courseDTO)) {
      return {
        ok: false,
        error: {
          path: `[${index}]`,
          message: 'Ожидается объект курса, не null и не массив',
        }
      }
    }

    if (!('course_id' in courseDTO) || typeof courseDTO.course_id !== 'string' || courseDTO.course_id.trim() === '') {
      return {
        ok: false,
        error: {
          path: `[${index}].course_id`,
          message: 'course_id должен быть непустой строкой',
        }
      }
    }

    if (!('course_title' in courseDTO) || typeof courseDTO.course_title !== 'string' || courseDTO.course_title.trim() === '') {
      return {
        ok: false,
        error: {
          path: `[${index}].course_title`,
          message: 'course_title должен быть непустой строкой',
        }
      }
    }

    if (!('course_category' in courseDTO) || !isCategory(courseDTO.course_category)) {
      return {
        ok: false,
        error: {
          path: `[${index}].course_category`,
          message: `course_category может принимать только одно из следующих значений: ${categories.join(', ')}`,
        }
      }
    }

    if (!('seats_available' in courseDTO) || typeof courseDTO.seats_available !== 'number' || !Number.isInteger(courseDTO.seats_available) || courseDTO.seats_available < 0) {
      return {
        ok: false,
        error: {
          path: `[${index}].seats_available`,
          message: 'seats_available должен быть целым числом от нуля',
        }
      }
    }

    if (!('course_version' in courseDTO) || typeof courseDTO.course_version !== 'number' || !Number.isInteger(courseDTO.course_version) || courseDTO.course_version <= 0) {
      return {
        ok: false,
        error: {
          path: `[${index}].course_version`,
          message: 'course_version должен быть целым числом больше нуля',
        }
      }
    }

    validatedCourses.push({
      course_id: courseDTO.course_id,
      course_title: courseDTO.course_title,
      course_category: courseDTO.course_category,
      seats_available: courseDTO.seats_available,
      course_version: courseDTO.course_version
    })
  }

  return {
    ok: true,
    data: validatedCourses
  }
}
