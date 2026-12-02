import { useId, useState } from 'react'
import type { Course } from '../course.types'
import Table from '../Table/Table'
import { parseCourses } from '../utils/parseCourses'
import EditForm from '../EditForm/EditForm'
import styles from './CoursesBoard.module.css'
import validCourses from '../courses.valid.json'
import invalidCourses from '../courses.invalid.json'
import emptyCourses from '../courses.empty.json'

type FixtureMode = 'validCourses' | 'invalidCourses' | 'emptyCourses'
type FixtureDictionary = Record<FixtureMode, unknown>

const fixtures: FixtureDictionary = {
  validCourses: validCourses,
  invalidCourses: invalidCourses,
  emptyCourses: emptyCourses
}

export default function CoursesBoard() {
  const fixtureSelectId = useId()
  const [editingCourse, setEditingCourse] = useState<Course | null>(null)
  const [fixtureMode, setFixtureMode] = useState<FixtureMode>('validCourses')
  const [result, setResult] = useState(() => parseCourses(fixtures[fixtureMode]))

  const handleSave = (updatedCourse: Course) => {
    setResult(previous => {
      if (!previous.isValid) {
        return previous
      }

      const updatedCourses = previous.courses.map(course =>
        course.id === updatedCourse.id ? updatedCourse : course
      )

      return {
        ...previous,
        courses: updatedCourses
      }
    })

    setEditingCourse(null)
  }

  const handleReset = () => {
    setEditingCourse(null)
  }

  const handleFixtureChange = (mode: FixtureMode) => {
    setFixtureMode(mode)
    setResult(parseCourses(fixtures[mode]))
    setEditingCourse(null)
  }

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
    },
    {
      id: 'actions',
      title: 'Действия',
      render: (course: Course) => (
        <button
          type="button"
          className={styles.editButton}
          onClick={() => {
            setEditingCourse(course)
          }}
        >
          Редактировать
        </button>
      )
    }
  ]

  return (
    <>
      <div className={styles.coursesBoard}>
        <section className={styles.panel}>
          <div className={styles.fixturePicker}>
            <label className={styles.fixtureLabel} htmlFor={fixtureSelectId}>Выберите набор данных</label>
            <select className={styles.fixtureSelect} id={fixtureSelectId} value={fixtureMode} onChange={e => handleFixtureChange(e.target.value as FixtureMode)}>
            <option value="validCourses">Корректные данные</option>
            <option value="invalidCourses">Некорректные данные</option>
            <option value="emptyCourses">Пустой массив</option>
            </select>
          </div>
        </section>
        <section className={styles.panel}>
          <div className={styles.panelHeading}>
            <div>
              <span className={styles.eyebrow}>01 / КАТАЛОГ</span>
              <h2 className={styles.title}>Учебные курсы</h2>
            </div>
            {result.isValid && <span className={styles.count}>Курсов: {result.courses.length}</span>}
          </div>
          {
            !result.isValid &&
              <div className={styles.error} role="alert">
                <span className={styles.errorIcon} aria-hidden="true">!</span>
                <div className={styles.errorContent}>
                  <h3 className={styles.errorTitle}>Не удалось загрузить курсы</h3>
                  <p className={styles.errorMessage}>{result.validationError.message}</p>
                  <code className={styles.errorPath}>{result.validationError.path}</code>
                </div>
              </div>
          }
          {
            result.isValid &&
            <>
              <Table
                rows={result.courses}
                getRowKey={course => course.id}
                columns={columns}
              />
              {
                editingCourse && (
                  <div className={styles.editor}>
                    <EditForm
                      key={editingCourse.id}
                      course={editingCourse}
                      onSave={handleSave}
                      onReset={handleReset}
                    />
                  </div>
                )
              }
            </>
          }
        </section>
      </div>
    </>
  )
}
