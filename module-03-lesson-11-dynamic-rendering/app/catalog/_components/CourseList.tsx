import Link from 'next/link';
import { Course } from '../_lib/course.types'

const CourseList = ({ courses }: { courses: Course[] }) => {
  return (
    <>
      {
        courses.length ? (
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
        ) : (
          <p className="font-medium text-xl">Курсов нет</p>
        )
      }
    </>
  )
}

export default CourseList;
