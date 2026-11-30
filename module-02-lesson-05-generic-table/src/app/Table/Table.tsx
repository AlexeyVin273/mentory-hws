import type { Key, ReactNode } from 'react'

export type TableProps<T> = {
  rows: T[]
  getRowKey: (row: T) => Key
  columns: {
    id: string
    title: string
    render: (row: T) => ReactNode
  }[]
}

const Table = <T,>(props: TableProps<T>) => {
  const { rows, getRowKey, columns } = props

  return (
    <div className="table-scroll">
    <table className="data-table">
      <thead>
        <tr>
          {
            columns.map(column => (
              <th key={column.id} scope="col">{column.title}</th>
            ))
          }
        </tr>
      </thead>
      <tbody>
        {
          rows.length > 0
            ? rows.map(row => (
                <tr key={getRowKey(row)} data-row-key={getRowKey(row)}>
                  {
                    columns.map(column => (
                      <td key={column.id}>{column.render(row)}</td>
                    ))
                  }
                </tr>
            ))
            : <tr>
                <td colSpan={columns.length} className="empty-state">
                  <span className="empty-icon" aria-hidden="true">≡</span>
                  <strong>Пока нет данных</strong>
                  <span>Здесь появятся записи, когда список будет заполнен.</span>
                </td>
              </tr>
        }
      </tbody>
    </table>
    </div>
  );
}

export default Table;
