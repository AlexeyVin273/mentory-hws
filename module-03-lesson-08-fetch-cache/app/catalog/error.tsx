'use client'

type CatalogErrorProps = {
  retry: () => void
  error: Error
}

const catalogError = ({retry, error}: CatalogErrorProps) => {
  const btnStyles = 'px-5 py-3 border border-gray-900 rounded-xl cursor-pointer [:hover]:border-gray-500 transition'

  return (
    <div>
      <h1 className="text-2xl font-bold">Ошибка при загрузке каталога</h1>
      <p>Каталог временно недоступен. Попробуйте ещё раз</p>
      {
        process.env.NODE_ENV === 'development' &&
        <div className="my-8 bg-red-300 border border-red-500 rounded-3xl p-6">
          <code>
            <pre>
              {error.message}
            </pre>
          </code>
        </div>
      }
      <div className="flex flex-wrap gap-4 mt-8">
        <button type="button" onClick={retry} className={btnStyles}>Повторить</button>
      </div>
    </div>
  );
}

export default catalogError;
