// 演習 3.2. URLに応じて画面を切り替える
// 社員データをカード形式で並べる画面

import EmployeeCard from '../components/EmployeeCard'

const employees = [
  { id: 101, name: '田中 太郎', department: '開発部' },
  { id: 102, name: '鈴木 花子', department: '総務部' },
  { id: 103, name: '佐藤 健一', department: '営業部' },
  { id: 104, name: '伊藤 美咲', department: '開発部' }
]

export default function EmployeeListPage() {
  return (
    <main className="container mt-4">
      <h1>社員一覧</h1>
      <div className="row g-3">
        {employees.map((employee) => (
          <EmployeeCard
            key={employee.id}
            id={employee.id}
            name={employee.name}
            department={employee.department}
          />
        ))}
      </div>
    </main>
  )
}
