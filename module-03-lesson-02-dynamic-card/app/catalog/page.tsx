import Link from 'next/link'
import { getCourses } from './_lib/courses'

export default async function Catalog() {
  const courses = await getCourses()

  return (
    <ul className="flex flex-col gap-4">
      {courses.map((course) => (
        <li key={course.id} className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold">
            <Link href={`/catalog/${course.id}`} className="underline [:hover]:text-orange-400 transition">
              {course.title}
            </Link>
          </h2>
        </li>
      ))}
    </ul>
  )
}
