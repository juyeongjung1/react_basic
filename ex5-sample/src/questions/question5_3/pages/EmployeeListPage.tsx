/* 演習 5.3. 氏名の一部で社員を検索する　EmployeeListPage.tsx */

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
  const [keyword, setKeyword] = useState('')

  async function loadEmployees(searchKeyword: string) {
    setErrorMessage('')
    try {
      /* c. キーワードの送信（EmployeeListPage.tsx）
         loadEmployees 内の axios.get() に第2引数を追加してください。
         第1引数は '/api/employees' のままにし、
         GETリクエストのクエリパラメータとして検索条件を送信します。
         第2引数には、params プロパティを持つオブジェクトを指定してください。
         params の中で、keyword に関数の引数（searchKeyword）の値を設定してください。
         解説: params のプロパティ名がクエリパラメータ名になり、その値がAPIに送られます。
       */
      const response = await axios.get<Employee[]>('/api/employees', {
        params: { keyword: searchKeyword }
      })
      /* i. 検索結果の反映の確認（EmployeeListPage.tsx）
         loadEmployees 内で、APIから受け取った検索結果（response.data）を
         setEmployees に渡していることを確認してください。
         解説: 絞り込みのたびに配列を置き換えるため、前の検索結果は残りません。
       */
      setEmployees(response.data)
    } catch (error) {
      console.error(error)
      setEmployees([])
      setErrorMessage('社員情報の取得に失敗しました。')
    }
  }

  /* j. 全社員を再表示する関数（handleShowAll）の作成（EmployeeListPage.tsx）
     loadEmployees の定義の後、コメント j の直後に、
     検索条件を解除して全社員を表示する引数のない関数（handleShowAll）を作成してください。
     1. 更新用関数（setKeyword）に空文字列 '' を渡し、［氏名］欄を空にしてください。
     2. 続けて、検索を行う関数（loadEmployees）に空文字列 '' を直接渡し、全件を検索してください。
     解説: setKeyword を呼び出した直後も、この関数内の keyword は変更前の値です。
           全件検索には空文字列を直接渡します。
   */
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
        {/* a. 検索条件の確認（EmployeeListPage.tsx）
            ［氏名］欄の入力内容が、
            キーワードを管理するstate（keyword）に反映されることを確認してください。
            解説: 入力中は keyword だけが変わります。検索は［検索］をクリックしたときに実行します。
         */}
        <input type="text" id="keyword" className="form-control w-auto"
          value={keyword} onChange={(e) => setKeyword(e.target.value)} />
        {/* b. 検索ボタンの設定（EmployeeListPage.tsx）
            ［検索］ボタンの開始タグを閉じる > より前に onClick を追加してください。
            引数のないアロー関数を指定し、クリックしたときに
            社員を検索する関数（loadEmployees）に入力値（keyword）を渡してください。
            解説: クリックした時点の keyword の値が、loadEmployees の引数 searchKeyword に入ります。
         */}
        <button type="button" className="btn btn-primary"
          onClick={() => loadEmployees(keyword)}>
          検索
        </button>
        {/* k. すべて表示ボタンの設定（EmployeeListPage.tsx）
            ［すべて表示］ボタンの開始タグを閉じる > より前に onClick を追加し、
            手順 j の関数（handleShowAll）を指定してください。
            解説: 引数を渡す必要がないので、onClick に関数そのものを指定できます。
         */}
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
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  )
}
