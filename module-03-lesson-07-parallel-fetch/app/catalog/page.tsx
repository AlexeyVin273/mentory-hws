import Link from 'next/link'
import { getCategories, getCourses } from './_lib/courses'
import { XIcon } from '@phosphor-icons/react/ssr';
import { loadCatalogSequential, loadCatalogParallel, type CatalogData } from './_lib/loadCatalog';

type Props = {
  params: Promise<{ id: string }>
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

const getCatalogData = async (strategy: string | string[] | undefined): Promise<CatalogData> => {
  switch (strategy) {
    case 'sequential':
      return loadCatalogSequential()
    case 'parallel':
      return loadCatalogParallel()
    default:
      return {
        courses: await getCourses(),
        course: null
      }
  }
}

export default async function Catalog({ searchParams }: Props) {
  const query = await searchParams
  const { category, strategy } = query
  const resetQuery = { ...query }
  delete resetQuery.category

  const { courses, course } = await getCatalogData(strategy)

  const categories = getCategories(courses)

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
    {
      Object.entries(categories).length > 0 && (
        <ul className="flex flex-wrap gap-4 mb-8">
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
      )
    }
    {
      filteredCourses.length ? (
        <ul className="flex flex-col gap-4">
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
      ) : (
        <p className="font-medium text-xl">Курсов нет</p>
      )
    }
    {
      course && (
        <div className="flex flex-col gap-3 mt-16">
          <h2 className="text-3xl font-semibold">Рекомендуемый курс</h2>
          <h3 className="text-2xl font-semibold">
            <Link href={`/catalog/${course.id}`} className="underline [:hover]:text-orange-400 transition">
              {course.title}
            </Link>
          </h3>
          <p className="font-semibold text-lg">Категория: {course.category}</p>
          <p className="font-semibold text-lg">Свободных мест: {course.seats}</p>
        </div>
      )
    }
    </>
  )
}
