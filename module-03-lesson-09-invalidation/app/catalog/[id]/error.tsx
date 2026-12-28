'use client'

import Link from "next/link"

type CatalogErrorProps = {
  retry: () => void
  reset: () => void
  error: Error
}

const catalogError = ({retry, reset, error}: CatalogErrorProps) => {
  const btnStyles = 'px-5 py-3 border border-gray-900 rounded-xl cursor-pointer [:hover]:border-gray-500 transition'

  return (
    <div>
      <h1 className="text-2xl font-bold">Ошибка при загрузке курса</h1>
      <p>Произошла ошибка при загрузке курса. Пожалуйста, попробуйте снова</p>
      <div className="my-8 bg-red-300 border border-red-500 rounded-3xl p-6">
        <code>
          <pre>
            {JSON.stringify(error, null, 2)}
          </pre>
        </code>
      </div>
      <div className="flex flex-wrap gap-4">
        <button type="button" onClick={retry} className={btnStyles}>Повторить</button>
        <button type="button" onClick={reset} className={btnStyles}>Сбросить</button>
      </div>
      <Link href="/catalog" className="inline-block font-semibold [:hover]:text-orange-400 transition mt-4">Вернуться к списку курсов</Link>
    </div>
  );
}

export default catalogError;
