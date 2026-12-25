import { getCourses } from '../_lib/courses'
import CourseList from '../_components/CourseList'
import { connection } from 'next/server'

export default async function RevalidatePage() {
  await connection()
  const courses = await getCourses('revalidate')

  return (
    <CourseList courses={courses} />
  )
}
