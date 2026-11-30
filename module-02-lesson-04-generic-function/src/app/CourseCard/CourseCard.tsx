import type { Course } from '../course.types'
import styles from './CourseCard.module.css'

type CourseCardProps = {
  course: Course
  isSelected: boolean
  onSelect: (id: string) => void
}

export default function CourseCard({ course, isSelected, onSelect }: CourseCardProps) {
  return (
    <div className={styles.courseCard} data-selected={isSelected}>
      <h4>{course.title}</h4>
      <p>Категория: {course.category}</p>
      <p>Свободных мест: {course.seats}</p>
      <button type="button" aria-pressed={isSelected} onClick={() => onSelect(course.id)}>
        {isSelected ? 'Выбран' : 'Выбрать курс'}
      </button>
    </div>
  )
}
