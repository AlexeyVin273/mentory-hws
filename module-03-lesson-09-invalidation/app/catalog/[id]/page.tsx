import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getCourseById } from '../_lib/courses'
import FavoriteButton from '../_components/FavoriteButton'
import EditCourseTitle from '../_components/EditCourseTitle'

type Props = {
  params: Promise<{ id: string }>
}

export async function generateMetadata(
  { params }: Props
) : Promise<Metadata> {
  const { id } = await params
  const course = await getCourseById(id)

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
      <div className="flex items-center gap-4">
        <h2 className="text-2xl font-bold">{course.title}</h2>
        <EditCourseTitle id={course.id} title={course.title} />
      </div>
      <p className="text-lg text-gray-600 font-medium">Категория: {course.category}</p>
      <span className="text-lg font-semibold underline">Оставшихся мест: {course.seats}</span>
      <FavoriteButton id={course.id} title={course.title} />
    </div>
  )
}
