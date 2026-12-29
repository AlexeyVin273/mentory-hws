import { notFound } from 'next/navigation'
import { getCourseById, getCourses } from '../_lib/courses'

type Props = {
  params: Promise<{ id: string }>
}

export const dynamic = 'error'
export const dynamicParams = false

export async function generateStaticParams() {
  const courses = await getCourses()

  return courses.map((course) => ({
    id: course.id
  }))
}

export default async function CatalogShow({ params }: Props) {
  const { id } = await params

  const course = await getCourseById(id)

  if (!course) {
    notFound()
  }

  const isAvailable = course.seats > 0

  return (
    <div className="flex flex-col gap-4">
      {
        !isAvailable && <span className="text-18 text-red-500">Мест нет</span>
      }
      <h2 className="text-2xl font-bold">{course.title}</h2>
      <p className="text-lg text-gray-600 font-medium">Категория: {course.category}</p>
      <span className="text-lg font-semibold underline">Оставшихся мест: {course.seats}</span>
    </div>
  )
}
