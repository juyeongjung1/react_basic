/* 演習 5.2. 社員を全件検索する　EmployeeListPage.tsx */

import { useEffect, useState } from 'react'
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

  async function loadEmployees() {
    try {
      /* b. 社員一覧の取得（EmployeeListPage.tsx）
         非同期関数（loadEmployees）の try ブロック内、コメント b の直後で、
         axios.get() を使ってGETリクエストを送信してください。
         型引数には社員情報の配列の型（Employee[]）、第1引数には '/api/employees' を指定し、
         await で受け取ったレスポンスを定数 response に格納してください。
       */

      /* g. 社員一覧の更新（EmployeeListPage.tsx）
         loadEmployees のコメント g の直後で、手順 f でAPIが返した社員情報の配列
         （response.data）を更新用関数（setEmployees）に渡してください。
       */

    } catch (error) {
      console.error(error)
      setEmployees([])
      setErrorMessage('社員情報の取得に失敗しました。')
    }
  }

  /* a. 画面表示時の処理の確認（EmployeeListPage.tsx）
     社員一覧画面を開くと、useEffect から社員一覧を取得
     する関数（loadEmployees）が呼び出されることを確認してください。
   */
  useEffect(() => {
    loadEmployees()
  }, [])

  return (
    <main className="container mt-4">
      <h1>社員一覧</h1>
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
          </tr>
        </thead>
        <tbody>
          {/* h. 表に表示するデータの確認（EmployeeListPage.tsx）
              手順 g で更新した社員情報の配列（employees）を、
              <tbody> 内の employees.map() で1名ずつ表示していることを確認してください。
           */}
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.name}</td>
              <td>{employee.department}</td>
              <td className={employee.isAtDesk === 1 ? 'text-success fw-bold' : 'text-danger fw-bold'}>
                {employee.isAtDesk === 1 ? '在席中' : '離席中'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  )
}
