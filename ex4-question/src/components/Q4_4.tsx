/* 演習 4.4. 社員一覧を自動的に表示する */

/* a. useEffectの読み込み（Q4_4.tsx）
    ファイルの先頭にある react からの既存のインポート文に useEffect を追加してください。
    すでに読み込んでいる useState はそのまま残してください。
 */
import { useState } from 'react'
import axios from 'axios'

type Employee = {
  id: number
  name: string
  department: string
  isAtDesk: boolean
}

export default function Q4_4() {
  /* b. 社員データを管理するstateの確認（Q4_4.tsx）
      社員データの配列（employees）を管理するstateを確認してください。
   */
  const [employees, setEmployees] = useState<Employee[]>([])

  /* c. 社員一覧を取得する関数の確認（Q4_4.tsx）
      社員一覧を取得する非同期関数（loadEmployees）の定義を確認してください。
      関数の定義は変更しないでください。
   */
  async function loadEmployees() {
    /* d. GETリクエストの送信先の確認（Q4_4.tsx）
        axios.get() の第1引数に '/api/employees' を指定してGETリクエストを送信していることを確認してください。
     */
    /* e. レスポンスの受け取りの確認（Q4_4.tsx）
        await で受け取ったレスポンスを定数 response に格納していることを確認してください。
     */
    const response = await axios.get<Employee[]>('/api/employees')
    /* f. 社員データの更新処理の確認（Q4_4.tsx）
        取得した社員データ（response.data）を更新用関数（setEmployees）に渡していることを確認してください。
     */
    setEmployees(response.data)
  }

  /* g. 画面表示時の自動取得（Q4_4.tsx）
      非同期関数（loadEmployees）の定義の後、return の前にあるコメント g の直後に useEffect を記述してください。
      第1引数には、社員一覧を取得する関数（loadEmployees）を呼び出す引数のないアロー関数を指定してください。
      第2引数には空配列 [] を指定してください。
   */

  return (
    <main className="container mt-4">
      <h1>社員一覧</h1>
      {/* h. 表示を初期化するボタンの設定（Q4_4.tsx）
          ［表示を初期化］ボタンの開始タグを閉じる > より前に onClick を追加してください。
          クリック時に社員データの更新用関数（setEmployees）に空配列 [] を渡す、
          引数のないアロー関数を指定してください。
          APIへのリクエストは送信しません。
       */}
      <button type="button" className="btn btn-secondary me-2 mb-3">
        表示を初期化
      </button>
      {/* i. 再取得ボタンの設定（Q4_4.tsx）
          ［再取得］ボタンの開始タグを閉じる > より前に onClick を追加し、
          クリック時に社員一覧を取得する関数（loadEmployees）が実行されるようにしてください。
       */}
      <button type="button" className="btn btn-primary mb-3">
        再取得
      </button>
      <p>取得件数：{employees.length}件</p>
      <table className="table table-bordered w-auto">
        <thead className="table-light">
          <tr>
            <th scope="col">社員番号</th>
            <th scope="col">氏名</th>
            <th scope="col">部署</th>
            <th scope="col">在席状況</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.name}</td>
              <td>{employee.department}</td>
              <td className={employee.isAtDesk ? 'text-success fw-bold' : 'text-danger fw-bold'}>
                {employee.isAtDesk ? '在席中' : '離席中'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  )
}
