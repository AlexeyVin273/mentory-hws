import { useState } from 'react'
import courses from '../courses.json'
import type { Course } from '../course.types'
import CourseCard from '../CourseCard/CourseCard'
import { groupBy } from '../utils/groupBy'
import styles from './CoursesBoard.module.css'

const catalog: Course[] = courses

export default function CoursesBoard() {
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const coursesByCategory = groupBy(catalog, course => course.category)
  console.log('groupped by category', coursesByCategory)
  console.log('Пустой массив', groupBy<Course>([], course => course.category)) // {}

  return (
    <div className={styles.coursesBoard}>
      {
        Object.entries(coursesByCategory).map(([category, courses]) => (
          <section key={category} className={styles.category}>
            <div className={styles.categoryHeader}>
              <h3>{category}</h3>
              <span className="count">{courses.length}</span>
            </div>
            <div className={styles.cards}>
            {
              courses.map(course => (
                <CourseCard
                  key={course.id}
                  course={course}
                  isSelected={selectedId === course.id}
                  onSelect={setSelectedId}
                />
              ))
            }
            </div>
          </section>
        ))
      }

    </div>
  )
}
