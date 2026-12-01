import { useState } from 'react'
import courses from '../courses.json'
import invalidCourses from '../invalid-courses.json'
import type { Course } from '../course.types'
import CourseCard from '../CourseCard/CourseCard'
import { validateCourses } from '../utils/validateCourses'
import styles from './CoursesBoard.module.css'

let catalog: Course[] = []
let invalidCatalog: Course[] = []

const validationResult = validateCourses(courses)

if (validationResult.ok) {
  catalog = validationResult.data
} else {
  console.error('Переданные данные не прошли проверку типов: ', validationResult.error.path, ': ', validationResult.error.message)
}

const invalidResult = validateCourses(invalidCourses)

if (invalidResult.ok) {
  invalidCatalog = invalidResult.data
} else {
  console.error('Переданные данные не прошли проверку типов: ', invalidResult.error.path, ': ', invalidResult.error.message)
}

export default function CoursesBoard() {
  const [selectedId, setSelectedId] = useState<string | null>(null)

  return (
    <>
      <h2>Данные из courses.json</h2>
      <div className={styles.coursesBoard}>
        {
          !validationResult.ok &&
            <p>{`Переданные данные не прошли проверку типов: ${validationResult.error.path}: ${validationResult.error.message}`}</p>
        }
        {catalog.map(course => (
          <CourseCard
            key={course.id}
            course={course}
            isSelected={selectedId === course.id}
            onSelect={setSelectedId}
          />
        ))}
      </div>
      <h2>Данные из invalid-courses.json</h2>
      <div className={styles.coursesBoard}>
        {
          !invalidResult.ok &&
            <p>{`Переданные данные не прошли проверку типов: ${invalidResult.error.path}: ${invalidResult.error.message}`}</p>
        }
        {invalidCatalog.map(course => (
          <CourseCard
            key={course.id}
            course={course}
            isSelected={selectedId === course.id}
            onSelect={setSelectedId}
          />
        ))}
      </div>
    </>
  )
}
