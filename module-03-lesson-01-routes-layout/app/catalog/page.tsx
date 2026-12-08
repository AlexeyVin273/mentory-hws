import courses from './courses.json'

export default function Catalog() {
  return (
    <ul className="flex flex-col gap-4">
      {courses.map((course) => (
        <li key={course.id} className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold">{course.title}</h2>
          <p className="text-gray-700">{course.category}</p>
          <p className="text-gray-700">Места: {course.seats}</p>
        </li>
      ))}
    </ul>
  )
}
