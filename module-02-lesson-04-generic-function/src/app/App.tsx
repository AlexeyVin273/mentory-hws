import CoursesBoard from './CoursesBoard/CoursesBoard'
import { applications } from './applications'
import { groupBy } from './utils/groupBy'

export default function App() {
  const applicationsByStatus = groupBy(applications, application => application.status)

  const result = groupBy(
    [{ category: '__proto__' }, { category: '__proto__' }],
    item => item.category,
  )

  console.log(Object.keys(result)) // ['__proto__']
  console.log(result['__proto__'].length) // 2

  return (
    <main className="page">
      <header className="pageHeader">
        <p className="eyebrow">Модуль 02 · Урок 04</p>
        <h1>Generic-функция группировки</h1>
        <p className="subtitle">Курсы по категориям, заявки по статусам.</p>
      </header>
      <section aria-labelledby="courses-heading">
        <h2 id="courses-heading" className="sectionTitle">Каталог курсов</h2>
        <CoursesBoard />
      </section>
      <section className="applications" aria-labelledby="applications-heading">
        <h2 id="applications-heading" className="sectionTitle">Заявки</h2>
        <div className="applicationGroups">
      {
        Object.entries(applicationsByStatus).map(([status, apps]) => (
          <section key={status} className="applicationGroup">
            <div className="applicationHeader">
              <h3 className="statusBadge" data-status={status}>{status}</h3>
              <span className="count">{apps.length}</span>
            </div>
            <ul className="applicationList">
            {
              apps.map(app => (
                <li key={app.id}>{app.id}</li>
              ))
            }
            </ul>
          </section>
        ))
      }
        </div>
      </section>
    </main>
  )
}
