import { type CourseDTO } from '../course.types'
import { toCourse } from './toCourse'

const sampleDTO: CourseDTO = {
  course_id: 'sample-react',
  course_title: 'Учебный React',
  seats_available: 10
}

const before = JSON.stringify(sampleDTO)
const courseFromDTO = toCourse(sampleDTO)
const courseFromDTO2 = toCourse(sampleDTO)
console.assert(JSON.stringify(courseFromDTO) === JSON.stringify(courseFromDTO2), 'toCourse должна возвращать одинаковый результат для одинакового DTO')
console.assert(JSON.stringify(sampleDTO) === before, 'toCourse не должна изменять исходный DTO')

const courseWithZeroSeats = toCourse({
  course_id: '0',
  course_title: 'No seats',
  seats_available: 0
})

const courseWithEightSeats = toCourse({
  course_id: '8',
  course_title: '8 seats',
  seats_available: 8
})

console.assert(courseWithZeroSeats.available === false, 'Курс с нулевым количеством мест должен быть недоступен')
console.assert(courseWithEightSeats.available === true, 'Курс с количеством мест больше нуля должен быть доступен')
