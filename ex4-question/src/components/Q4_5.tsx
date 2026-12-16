/* 演習 4.5. 通信エラーを表示し、再取得できるようにする */

import { useEffect, useState } from 'react'
import axios from 'axios'

type Employee = {
  id: number
  name: string
  department: string
  isAtDesk: boolean
}

export default function Q4_5() {
  /* a. エラーメッセージを管理するstateの確認（Q4_5.tsx）
      1. 社員データの配列（employees）を管理するstateを確認してください。
   */
  const [employees, setEmployees] = useState<Employee[]>([])
  /* 2. エラーメッセージ（errorMessage）の初期値が
        空文字列 '' であることを確認してください。
     3. エラーメッセージの更新用関数が
        setErrorMessage であることを確認してください。
     詳細は、演習ガイドの演習4.5（手順 a）のstateの定義表を参照してください。
   */
  const [errorMessage, setErrorMessage] = useState('')

  async function loadEmployees() {
    /* b. 通信処理をtryとcatchで囲む（Q4_5.tsx）
        社員一覧を取得する非同期関数（loadEmployees）の中で、
        既存のGETリクエストと社員データの更新処理を
        try ブロックの中に移動してください。
        axios.get() の第1引数は '/api/employees' のままにします。
        続けて catch ブロックを記述し、
        例外情報を変数 error で受け取ってください。
     */
    const response = await axios.get<Employee[]>('/api/employees')
    setEmployees(response.data)
    /* c. 通信が成功したときの処理（Q4_5.tsx）
        try ブロック内で、社員データ（response.data）を
        setEmployees に渡す処理の直後に、
        エラーメッセージ（errorMessage）を
        空文字列 '' に戻す処理を追加してください。
     */
    /* d. 通信に失敗したときの処理（Q4_5.tsx）
        catch ブロック内で次の3つの処理を記述してください。
        1. console.error() に例外情報（error）を渡して、
           ブラウザーのコンソールに出力してください。
        2. 社員データの配列（employees）を空配列 [] に更新してください。
        3. エラーメッセージ（errorMessage）に
           文字列 '社員情報の取得に失敗しました。' を設定してください。
     */
  }

  /* f. 画面表示時の自動取得の確認（Q4_5.tsx）
     useEffect が、画面を表示したときに
     社員一覧を取得する非同期関数（loadEmployees）を
     呼び出していることを確認してください。
   */
  useEffect(() => {
    loadEmployees()
  }, [])

  return (
    <main className="container mt-4">
      <h1>社員一覧</h1>
      {/* e. エラーメッセージの表示（Q4_5.tsx）
          return 内のコメント e の直後、
          <h1> の終了タグと［再取得］ボタンの間に、
          エラーメッセージ（errorMessage）が空文字列 '' ではない
          場合だけ表示する <p> 要素を追加してください。
          論理AND演算子（&&）を使用し、
          <p> の内容には errorMessage の値をJSXの式で表示してください。
          className に 'alert alert-danger'、
          role に 'alert' を指定してください。
       */}
      {/* g. 再取得ボタンの確認（Q4_5.tsx）
          ［再取得］ボタンの onClick に、
          社員一覧を取得する非同期関数（loadEmployees）が
          指定されていることを確認してください。
       */}
      <button type="button" className="btn btn-primary mb-3" onClick={loadEmployees}>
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
