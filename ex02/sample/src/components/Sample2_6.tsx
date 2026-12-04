export default function Sample2_6() {
  const employees = [
    { id: 201, name: '加藤 陽子', department: '総務部' },
    { id: 202, name: '高橋 健', department: '開発部' },
    { id: 203, name: '山本 彩', department: '営業部' }
  ]

  return (
    <main className="container mt-4">
      <h1>社員一覧</h1>
      <table className="table table-bordered w-auto">
        <thead className="table-light">
          <tr>
            <th scope="col">社員番号</th>
            <th scope="col">氏名</th>
            <th scope="col">部署</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.name}</td>
              <td>{employee.department}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  )
}
