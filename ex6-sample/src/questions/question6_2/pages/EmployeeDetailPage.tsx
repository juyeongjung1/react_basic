/* 演習 6.2. 社員情報を更新する　EmployeeDetailPage.tsx */

import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import axios from 'axios'

type EmployeeDetail = {
  id: number
  name: string
  department: string
  isAtDesk: number
  extension: string
}

export default function EmployeeDetailPage() {
  const { id } = useParams()
  const [employee, setEmployee] = useState<EmployeeDetail | null>(null)
  const [errorMessage, setErrorMessage] = useState('')

  async function loadEmployee(employeeId: string) {
    setEmployee(null)
    setErrorMessage('')
    try {
      const response = await axios.get<EmployeeDetail>(`/api/employees/${employeeId}`)
      setEmployee(response.data)
    } catch (error) {
      console.error(error)
      setErrorMessage('社員情報の取得に失敗しました。')
    }
  }

  useEffect(() => {
    if (id !== undefined) {
      loadEmployee(id)
    }
  }, [id])

  return (
    <main className="container mt-4">
      <h1>社員詳細</h1>
      {errorMessage !== '' && (
        <p className="alert alert-danger" role="alert">{errorMessage}</p>
      )}
      {employee !== null && (
        <div className="card mb-3" style={{ maxWidth: '420px' }}>
          <div className="card-body">
            <h2 className="h5 card-title">{employee.name}</h2>
            <dl className="row mb-0">
              <dt className="col-5">社員番号</dt>
              <dd className="col-7">{employee.id}</dd>
              <dt className="col-5">部署</dt>
              <dd className="col-7">{employee.department}</dd>
              <dt className="col-5">在席状況</dt>
              <dd className="col-7">
                <span className={employee.isAtDesk === 1 ? 'text-success fw-bold' : 'text-danger fw-bold'}>
                  {employee.isAtDesk === 1 ? '在席中' : '離席中'}
                </span>
              </dd>
              <dt className="col-5">内線番号</dt>
              <dd className="col-7">{employee.extension}</dd>
            </dl>
            {/* a. 編集画面へのリンクの確認（EmployeeDetailPage.tsx）
                ［編集］の Link の to に、表示中の社員番号（employee.id）を含む
                パスが指定されていることを確認してください。
                社員番号105の場合は '/exercise-6-2/employees/105/edit' です。
                解説: 社員番号をURLに含め、どの社員を編集するかを編集画面に伝えます。
             */}
            <Link to={`/exercise-6-2/employees/${employee.id}/edit`} className="btn btn-primary">編集</Link>
          </div>
        </div>
      )}
      <Link to="/exercise-6-2/employees" className="btn btn-secondary">社員一覧へ戻る</Link>
    </main>
  )
}
