import type { ChangeEvent, FormEvent } from 'react'
import { useId, useState } from "react";
import { type CourseDraft, type Course, type CourseFormErrors } from "@/app/course.types";
import styles from './EditForm.module.css'

type EditFormProps = {
  course: Course
  onSave: (course: Course) => void
  onReset?: () => void
}

const EditForm = ({ course, onSave, onReset }: EditFormProps) => {
  const formId = useId()
  const [draft, setDraft] = useState<CourseDraft>({
    title: course.title,
    seats: String(course.seats)
  })
  const [errors, setErrors] = useState<CourseFormErrors>({})

  const handleTitleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.currentTarget.value
    setDraft(previous => ({
      ...previous,
      title: value
    }))

    setErrors(previous => {
      const { title, ...rest } = previous
      return rest
    })
  }

  const handleSeatsChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.currentTarget.value

    setDraft(previous => ({
      ...previous,
      seats: value
    }))

    setErrors(previous => {
      const { seats, ...rest } = previous
      return rest
    })
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: CourseFormErrors = {}

    const title = draft.title.trim()
    const seatsNumber = Number(draft.seats)

    if (title.length === 0) {
      nextErrors.title = 'Введите название курса'
    }

    if (title.length > 80) {
      nextErrors.title = 'Название курса не должно превышать 80 символов'
    }

    if (draft.seats.trim() === '') {
      nextErrors.seats = 'Введите количество мест'
    }

    if (!Number.isInteger(seatsNumber) || seatsNumber < 0) {
      nextErrors.seats = 'Введите целое число от 0'
    }

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    onSave({
      ...course,
      title,
      seats: seatsNumber,
      available: seatsNumber > 0
    })
  }

  const handleReset = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    setDraft({
      title: course.title,
      seats: String(course.seats)
    })

    setErrors({})

    if (onReset) {
      onReset()
    }
  }

  const hasTitleErrors = Boolean(errors.title)
  const hasSeatsErrors = Boolean(errors.seats)

  return (
    <form className={styles.form} onSubmit={handleSubmit} onReset={handleReset}>
      <h4 className={styles.heading}>Редактирование курса</h4>
      <label className={styles.field}>
        <span className={styles.label}>Название курса</span>
        <input className={styles.input} type="text" placeholder="Введите название" value={draft.title} onChange={handleTitleChange} aria-invalid={hasTitleErrors} aria-describedby={hasTitleErrors ? `${formId}-title-error` : undefined} />
        {
          hasTitleErrors &&
            <span className={styles.error} id={`${formId}-title-error`} role="alert">{errors.title}</span>
        }
      </label>
      <label className={styles.field}>
        <span className={styles.label}>Количество мест</span>
        <input className={styles.input} type="text" inputMode="numeric" placeholder="Например, 12" value={draft.seats} onChange={handleSeatsChange} aria-invalid={hasSeatsErrors} aria-describedby={`${formId}-seats-hint${hasSeatsErrors ? ` ${formId}-seats-error` : ''}`} />
        <span className={styles.hint} id={`${formId}-seats-hint`}>Целое число от 0</span>
        {
          hasSeatsErrors &&
            <span className={styles.error} id={`${formId}-seats-error`} role="alert">{errors.seats}</span>
        }
      </label>
      <button className={styles.submit} type="submit">Сохранить</button>
      <button className={styles.reset} type="reset">Отменить</button>
    </form>
  );
}

export default EditForm;
