import { getCourses } from '../_lib/courses'
import CourseList from '../_components/CourseList'
import { connection } from 'next/server'

export default async function NoStorePage() {
  await connection()
  const courses = await getCourses('no-store')

  return (
    <CourseList courses={courses} />
  )
}
