import { isCategory, categories, type Course } from './course.types'

export type ValidationResult =
  | { ok: true; data: Course[] }
  | { ok: false; error: { path: string; message: string } }

export function validateCourses(value: unknown): ValidationResult {
  if (!Array.isArray(value)) {
    return {
      ok: false,
      error: {
        path: '$',
        message: 'Переданное значение не является массивом',
      },
    }
  }

  const items: unknown[] = value
  const validatedCourses: Course[] = []
  const seenIds = new Set<string>()

  for (const [index, course] of items.entries()) {
    if (
      typeof course !== 'object' ||
      course === null ||
      Array.isArray(course)
    ) {
      return {
        ok: false,
        error: {
          path: `[${index}]`,
          message: 'Ожидается объект курса, не null и не массив',
        },
      }
    }

    if (
      !('id' in course) ||
      typeof course.id !== 'string' ||
      course.id.trim() === ''
    ) {
      return {
        ok: false,
        error: {
          path: `[${index}].id`,
          message: 'id должен быть непустой строкой',
        },
      }
    }

    if (seenIds.has(course.id)) {
      return {
        ok: false,
        error: {
          path: `[${index}].id`,
          message: `Повторяющийся id: ${course.id}`,
        },
      }
    }

    seenIds.add(course.id)

    if (
      !('title' in course) ||
      typeof course.title !== 'string' ||
      course.title.trim() === ''
    ) {
      return {
        ok: false,
        error: {
          path: `[${index}].title`,
          message: 'title должен быть непустой строкой',
        },
      }
    }

    if (!('category' in course) || !isCategory(course.category)) {
      return {
        ok: false,
        error: {
          path: `[${index}].category`,
          message: `category может принимать только одно из следующих значений: ${categories.join(', ')}`,
        },
      }
    }

    if (
      !('seats' in course) ||
      typeof course.seats !== 'number' ||
      !Number.isInteger(course.seats) ||
      course.seats < 0
    ) {
      return {
        ok: false,
        error: {
          path: `[${index}].seats`,
          message: 'seats должен быть целым числом от нуля',
        },
      }
    }

    if (
      !('version' in course) ||
      typeof course.version !== 'number' ||
      !Number.isInteger(course.version) ||
      course.version <= 0
    ) {
      return {
        ok: false,
        error: {
          path: `[${index}].version`,
          message: 'version должен быть целым числом больше нуля',
        },
      }
    }

    validatedCourses.push({
      id: course.id,
      title: course.title,
      category: course.category,
      seats: course.seats,
      version: course.version,
    })
  }

  return {
    ok: true,
    data: validatedCourses,
  }
}
