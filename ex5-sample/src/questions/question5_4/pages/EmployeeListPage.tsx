/* 演習 5.4. 選択した社員の詳細を表示する　EmployeeListPage.tsx */

import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import axios from 'axios'

type Employee = {
  id: number
  name: string
  department: string
  isAtDesk: number
}

export default function EmployeeListPage() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [errorMessage, setErrorMessage] = useState('')
  const [keyword, setKeyword] = useState('')

  async function loadEmployees(searchKeyword: string) {
    setErrorMessage('')
    try {
      const response = await axios.get<Employee[]>('/api/employees', {
        params: { keyword: searchKeyword }
      })
      setEmployees(response.data)
    } catch (error) {
      console.error(error)
      setEmployees([])
      setErrorMessage('社員情報の取得に失敗しました。')
    }
  }

  function handleShowAll() {
    setKeyword('')
    loadEmployees('')
  }

  useEffect(() => {
    loadEmployees('')
  }, [])

  return (
    <main className="container mt-4">
      <h1>社員一覧</h1>

      <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
        <label htmlFor="keyword">氏名</label>
        <input type="text" id="keyword" className="form-control w-auto"
          value={keyword} onChange={(e) => setKeyword(e.target.value)} />
        <button type="button" className="btn btn-primary"
          onClick={() => loadEmployees(keyword)}>
          検索
        </button>
        <button type="button" className="btn btn-secondary"
          onClick={handleShowAll}>
          すべて表示
        </button>
      </div>
      {errorMessage !== '' && (
        <p className="alert alert-danger" role="alert">{errorMessage}</p>
      )}
      <p>表示件数：{employees.length}件</p>
      <table className="table table-bordered w-auto align-middle">
        <thead className="table-light">
          <tr>
            <th scope="col">社員番号</th>
            <th scope="col">氏名</th>
            <th scope="col">部署</th>
            <th scope="col">在席状況</th>
            <th scope="col">操作</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.name}</td>
              <td>{employee.department}</td>
              <td className={employee.isAtDesk === 1 ? 'text-success fw-bold' : 'text-danger fw-bold'}>
                {employee.isAtDesk === 1 ? '在席中' : '離席中'}
              </td>
              <td>
                {/* a. 詳細画面へのリンクの確認（EmployeeListPage.tsx）
                    ［詳細］の Link の to に、選択した社員の番号（employee.id）を含む
                    パスが指定されていることを確認してください。
                    社員番号104の場合は '/exercise-5-4/employees/104' です。
                    解説: 社員ごとに異なる番号をURLに含めて、同じ詳細画面に移動します。
                 */}
                <Link to={`/exercise-5-4/employees/${employee.id}`} className="btn btn-primary btn-sm">
                  詳細
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  )
}
