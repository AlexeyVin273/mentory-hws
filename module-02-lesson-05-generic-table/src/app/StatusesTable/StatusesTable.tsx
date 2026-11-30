import { useState } from "react";
import Table from "../Table/Table";

type Application = {
  id: string,
  status: 'new' | 'approved' | 'done'
}

const applications: Application[] = [
  { id: 'Request-1', status: 'new'},
  { id: 'Request-2', status: 'done'},
  { id: 'Request-3', status: 'done'},
  { id: 'Request-4', status: 'done'},
  { id: 'Request-5', status: 'approved'},
  { id: 'Request-6', status: 'done'},
  { id: 'Request-7', status: 'approved'},
  { id: 'Request-8', status: 'new'}
]

const StatusesTable = () => {
  const [apps, setApps] = useState<Application[]>(applications)

  const columns = [
    {
      id: 'id',
      title: 'ID',
      render: (application: Application) => <span className="request-id">{application.id}</span>
    },
    {
      id: 'status',
      title: 'Status',
      render: (application: Application) => <span className={`status status--${application.status}`}>{application.status}</span>
    }
  ]

  const handleMoveRows = () => {
    setApps(prev => [...prev].reverse())
  }

  return (
    <section className="panel requests-panel">
      <div className="panel-heading"><div><span className="eyebrow">03 / ЗАЯВКИ</span><h2>Статусы заявок</h2><p>Меняйте порядок — каждая заявка сохранит свой ключ.</p></div>
      <button className="reorder-button" type="button" onClick={handleMoveRows}><span aria-hidden="true">↕</span> Переставить строки</button>
      </div>
      <Table
        rows={apps}
        getRowKey={application => application.id}
        columns={columns}
      />
      <div className="panel-footer"><span>{apps.length} заявок</span><span>Ключ строки: ID заявки</span></div>
    </section>
  );
}

export default StatusesTable;
