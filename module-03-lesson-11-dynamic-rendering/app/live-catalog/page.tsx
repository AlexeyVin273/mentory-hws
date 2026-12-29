import { ArrowRightIcon, ChecksIcon, CodeIcon, StackIcon } from '@phosphor-icons/react/ssr'
import Link from 'next/link'
import { connection } from 'next/server'
import { getCategories, getCourses } from '@/app/catalog/_lib/courses'

const categoryIcons = { frontend: CodeIcon, fullstack: StackIcon, quality: ChecksIcon }

export default async function LiveCatalogPage() {
  console.log('До connection')
  await connection()
  console.log('После connection')

  const courses = await getCourses('no-store')
  const categories = getCategories(courses)

  return (
    <section className="py-8 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Живой каталог</h1>
      <p className="mt-2 mb-7 text-neutral-600 dark:text-neutral-400">
        Обновите страницу, чтобы проверить наличие мест.
      </p>
      {courses.length === 0 ? (
        <p>Курсов пока нет.</p>
      ) : (
        <ul className="divide-y divide-neutral-200 rounded-2xl border border-neutral-200 dark:divide-neutral-700 dark:border-neutral-700">
          {courses.map(({ id, title, category, seats }) => {
            const Icon = categoryIcons[category]
            return (
              <li key={id}>
                <Link
                  href={`/catalog/${id}`}
                  className="group flex items-center gap-4 rounded-xl p-4 transition-colors hover:bg-green-50 focus-visible:outline-green-600 sm:p-5 dark:hover:bg-green-950"
                >
                  <span className="hidden rounded-xl bg-green-100 p-3 text-green-800 sm:block">
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                    <div className="min-w-0">
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">{categories[category]}</p>
                      <h2 className="text-lg font-semibold wrap-anywhere">{title}</h2>
                    </div>
                    <span className={`shrink-0 text-sm font-medium ${seats ? 'text-green-800 dark:text-green-300' : 'text-neutral-500 dark:text-neutral-400'}`}>
                      {seats ? `Свободных мест: ${seats}` : 'Мест нет'}
                    </span>
                  </div>
                  <ArrowRightIcon size={20} aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
