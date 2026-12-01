export type Course = {
  id: string
  title: string
  seats: number
  available: boolean
}

export type CourseDTO = {
  course_id: string
  course_title: string
  seats_available: number
}

export function isCourseDTO(value: unknown): value is CourseDTO {
  if (typeof value !== 'object' || value ===null) {
    return false
  }

  return (
    'course_id' in value &&
    typeof value.course_id === 'string' &&
    'course_title' in value &&
    typeof value.course_title === 'string' &&
    'seats_available' in value &&
    typeof value.seats_available === 'number' &&
    Number.isInteger(value.seats_available) &&
    value.seats_available >= 0
  )
}
