import { applyEdit } from "./utils/applyEdit"
import type { Course } from './course.types'

const course: Course = {
  id: 'sample-react',
  title: 'Учебный React',
  category: 'frontend',
  seats: 10,
  version: 1,
}

const editWithId = { title: 'React', id: 'other' }
const editWithVersion = { title: 'React', version: 2 }

applyEdit(course, { title: 'React' })
applyEdit(course, { seats: 10 })
applyEdit(course, {})

// @ts-expect-error — id менять нельзя
applyEdit(course, { id: 'another-id' })

// @ts-expect-error — version менять нельзя
applyEdit(course, { version: 2 })

// @ts-expect-error — category не является параметром CourseEdit
applyEdit(course, { category: 'ml engeneering' })

// @ts-expect-error — seats должен быть числом
applyEdit(course, { seats: '10' })

// @ts-expect-error — title должен быть строкой
applyEdit(course, { title: 10 })

// @ts-expect-error — id запрещён и через переменную
applyEdit(course, editWithId)

// @ts-expect-error — version запрещён и через переменную
applyEdit(course, editWithVersion)
