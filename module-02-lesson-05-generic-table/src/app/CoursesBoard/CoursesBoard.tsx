import courses from '../courses.json'
import type { Course } from '../course.types'
import Table from '../Table/Table'
import styles from './CoursesBoard.module.css'

const catalog: Course[] = courses
const empty: Course[] = []

export default function CoursesBoard() {
  const columns = [
    {
      id: 'title',
      title: 'Название курса',
      render: (course: Course) => course.title
    },
    {
      id: 'category',
      title: 'Категория',
      render: (course: Course) => course.category
    },
    {
      id: 'seats',
      title: 'Свободных мест',
      render: (course: Course) => `${course.seats} мест`
    }
  ]

  return (
    <div className={styles.coursesBoard}>
      <section className="panel">
      <div className="panel-heading"><div><span className="eyebrow">01 / КАТАЛОГ</span><h2>Учебные курсы</h2></div><span className="count">{catalog.length} курса</span></div>
      <Table
        rows={catalog}
        getRowKey={course => course.id}
        columns={columns}
      />
      </section>
      <section className="panel">
      <div className="panel-heading"><div><span className="eyebrow">02 / ПУСТОЙ СПИСОК</span><h2>Новые курсы</h2></div><span className="count">0 курсов</span></div>
      <Table
        rows={empty}
        getRowKey={course => course.id}
        columns={columns}
      />
      </section>
    </div>
  )
}
