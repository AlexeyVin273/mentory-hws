import type { Course, CourseDTO } from '../course.types'

export function toCourse(dto: CourseDTO): Course {
  return {
    id: dto.course_id,
    title: dto.course_title,
    category: dto.course_category,
    seats: dto.seats_available,
    available: dto.seats_available > 0,
    version: dto.course_version
  }
}
