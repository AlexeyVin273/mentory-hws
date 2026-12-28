'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Course } from '../_lib/course.types'

type EditProps = Pick<Course, 'id' | 'title'>

const EditCourseTitle = ({ id, title }: EditProps) => {
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [draftTitle, setDraftTitle] = useState(title)

  const router = useRouter()

  const handleOpenDialog = () => {
    setIsEditing(true)
    setDraftTitle(title)
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSaving(true)

    try {
      const response = await fetch(`/api/courses/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ title: draftTitle })
      })

      if (!response.ok) {
        throw new Error(`Ошибка при обновлении заголовка курса: ${response.statusText}`)
      }

      setIsEditing(false)

      router.refresh()
    } catch (error) {
      console.error(error)
    } finally {
      setIsSaving(false)
    }
  }

  const handleReset = () => {
    setIsEditing(false)
    setDraftTitle(title)
  }

  return (
    <div>
      <button
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
        onClick={handleOpenDialog}
      >
        Редактировать
      </button>

      {isEditing && (
        <dialog open className="fixed inset-[50%] -translate-1/2 flex items-center justify-center bg-black bg-opacity-50">
          <form
            method="dialog"
            className="flex flex-col gap-4 p-6 bg-white border rounded shadow-lg"
            onSubmit={handleSubmit}
            onReset={handleReset}
          >
            <label className="flex flex-col gap-2">
              Новый заголовок:
              <input
                type="text"
                value={draftTitle}
                onChange={(e) => setDraftTitle(e.target.value)}
                className="border p-2 rounded"
              />
            </label>
            <div className="flex gap-4">
              <button
                type="submit"
                className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
                disabled={isSaving}
              >
                {isSaving ? 'Сохраняем...' : 'Сохранить'}
              </button>
              <button
                type="reset"
                className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition"
              >
                Отмена
              </button>
            </div>
          </form>
        </dialog>
      )}
    </div>
  )
}

export default EditCourseTitle;
