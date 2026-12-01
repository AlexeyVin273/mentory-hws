import type { Course } from '../course.types'
import styles from './CourseCard.module.css'

type CourseCardProps = {
  course: Course
  isSelected: boolean
  onSelect: (id: string) => void
}

export default function CourseCard({ course, isSelected, onSelect }: CourseCardProps) {
  return (
    <div className={styles.courseCard}>
      <h3>{course.title}</h3>
      {
        course.available
          ? <>
              <p>Курс доступен для заказа</p>
              <p>Свободных мест: {course.seats}</p>
            </>
          : <p>
              Нет мест
            </p>
      }
      <button type="button" aria-pressed={isSelected} onClick={() => onSelect(course.id)} disabled={!course.available}>
        {isSelected ? 'Выбран' : 'Выбрать курс'}
      </button>
    </div>
  )
}
