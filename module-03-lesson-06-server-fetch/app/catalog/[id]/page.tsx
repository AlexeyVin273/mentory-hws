import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { findCourseById, getCourseById } from '../_lib/courses'
import FavoriteButton from '../_components/FavoriteButton'

type Props = {
  params: Promise<{ id: string }>
}

export async function generateMetadata(
  { params }: Props
) : Promise<Metadata> {
  const { id } = await params
  const course = findCourseById(id)

  return course ? {
    title: course.title
  } : {}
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
      <FavoriteButton id={course.id} title={course.title} />
    </div>
  )
}
