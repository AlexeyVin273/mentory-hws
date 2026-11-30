import type { Course, CourseEdit } from '../course.types'

export const applyEdit = (course: Course, edit:  CourseEdit & {id?: never, version?: never}): Course => {
  return {
    ...course,
    title: edit.title ?? course.title,
    seats: edit.seats ?? course.seats
  }
}
