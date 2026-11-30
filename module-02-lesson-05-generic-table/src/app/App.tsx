import CoursesBoard from './CoursesBoard/CoursesBoard'
import StatusesTable from './StatusesTable/StatusesTable'

export default function App() {
  return (
    <main className="page">
      <header className="page-header">
        <span className="eyebrow">ПРАКТИКА / TYPESCRIPT</span>
        <div className="page-title"><h1>Одна таблица. Разные данные.</h1><span className="lesson-number">05</span></div>
        <p>Курсы и заявки — в одном универсальном компоненте с ключом строки.</p>
      </header>
      <CoursesBoard />
      <StatusesTable />
      <footer className="page-footer">Модуль 02 <span>Generic-компоненты · Props & Types</span></footer>
    </main>
  )
}
