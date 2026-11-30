import { useState } from 'react'
import coursesData from '../courses.json'
import type { Course, CourseEdit } from '../course.types'
import CourseCard from '../CourseCard/CourseCard'
import { applyEdit } from '../utils/applyEdit'
import styles from './CoursesBoard.module.css'

export default function CoursesBoard() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [courses, setCourses] = useState<Course[]>(coursesData)

  const handleSave = (id: Course['id'], edit: CourseEdit) => {
    setCourses(previous =>
      previous.map(course =>
        course.id === id ? applyEdit(course, edit) : course
      )
    )
  }

  return (
    <div className={styles.coursesBoard}>
      {courses.map(course => (
        <CourseCard
          key={course.id}
          course={course}
          isSelected={selectedId === course.id}
          onSelect={setSelectedId}
          onSave={handleSave}
        />
      ))}
    </div>
  )
}
