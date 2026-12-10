import Link from 'next/link'
import { Categories, getCategories, getCourses } from './_lib/courses'
import { XIcon } from '@phosphor-icons/react/ssr';

type Props = {
  params: Promise<{ id: string }>
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function Catalog({ searchParams }: Props) {
  const courses = await getCourses()
  const query = await searchParams
  const { category } = query
  const resetQuery = { ...query }
  delete resetQuery.category

  const categories = getCategories()

  const filteredCourses =
    typeof category === 'string' &&
    category &&
    Object.hasOwn(categories, category)
    ? courses.filter(course => course.category === category)
    : courses

  const categoryStyles = "flex items-center justify-center gap-3 px-6 py-3 border border-gray-400 rounded-2xl text-2xl font-medium [:hover]:border-gray-700 transition"
  const resetStyles = `${categoryStyles} bg-red-500 [:hover]:bg-red-700 text-white`

  return (
    <>
      <ul className="flex flex-wrap gap-4">
        {
          Object.entries(categories).map(([categoryId, categoryName]) => (
            <li key={categoryId}>
              <Link href={{ pathname: '/catalog', query: { ...query, category: categoryId } }} className={categoryStyles}>
                {categoryName}
              </Link>
            </li>
          ))
        }
        <li>
          <Link href={{ pathname: '/catalog', query: resetQuery }} className={resetStyles}>
            <XIcon />
            Сбросить
          </Link>
        </li>
      </ul>
      <ul className="flex flex-col gap-4 mt-8">
        {filteredCourses.map((course) => (
          <li key={course.id} className="flex flex-col gap-2">
            <h2 className="text-lg font-semibold">
              <Link href={`/catalog/${course.id}`} className="underline [:hover]:text-orange-400 transition">
                {course.title}
              </Link>
            </h2>
          </li>
        ))}
      </ul>
    </>
  )
}
