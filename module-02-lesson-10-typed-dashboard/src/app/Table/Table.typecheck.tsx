import type { Course } from '../course.types'
import { parseCourses } from '../utils/parseCourses'
import Table from './Table'

const columns = [
  {
    id: 'title',
    title: 'Название курса',
    render: (course: Course) => course.title,
  },
]

const getRowKey = (course: Course) => course.id

export function acceptsParsedCourses(fixture: unknown) {
  const result = parseCourses(fixture)

  if (!result.isValid) return null

  return <Table<Course> rows={result.courses} getRowKey={getRowKey} columns={columns} />
}

export function rejectsRawFixture(fixture: unknown) {
  // @ts-expect-error: непроверенный fixture нельзя передать в rows
  return <Table<Course> rows={fixture} getRowKey={getRowKey} columns={columns} />
}
