/* 演習 5.4. 選択した社員の詳細を表示する　EmployeeDetailPage.tsx */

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
  /* b. 画面のURLから取得する社員番号の確認（EmployeeDetailPage.tsx）
     useParams() の戻り値から、URLパラメータの社員番号（id）を取り出していることを確認してください。
     解説: ルート employees/:id の :id に対応する値を文字列として受け取ります。
   */
  const { id } = useParams()
  /* c. 社員1名分の情報を管理するstateの確認（EmployeeDetailPage.tsx）
     社員情報を取得する前の employee の初期値が null であることを確認してください。
     解説: EmployeeDetail 型のオブジェクトを取得するまで、詳細欄は表示しません。
   */
  const [employee, setEmployee] = useState<EmployeeDetail | null>(null)
  const [errorMessage, setErrorMessage] = useState('')

  async function loadEmployee(employeeId: string) {
    setEmployee(null)
    setErrorMessage('')
    try {
      /* e. 社員1名分の情報の取得（EmployeeDetailPage.tsx）
         loadEmployee の try ブロック内、コメント e の直後で、
         axios.get() を使ってGETリクエストを送信してください。
         型引数には社員1名分の型（EmployeeDetail）を指定してください。
         第1引数には、'/api/employees/' の末尾に社員番号（employeeId）を付けたパスを指定します。
         テンプレートリテラルを使ってください。
         社員番号104なら '/api/employees/104' です。
         await で受け取ったレスポンスを定数 response に格納してください。
         解説: 社員1名分のオブジェクトを受け取るため、型引数には配列の型を指定しません。
       */
      const response = await axios.get<EmployeeDetail>(`/api/employees/${employeeId}`)
      /* l. 詳細画面の更新（EmployeeDetailPage.tsx）
         loadEmployee のコメント l の直後で、
         手順 k でAPIが返した社員情報（response.data）を更新用関数（setEmployee）に渡してください。
         解説: employee に社員情報が格納されると、employee が null でない場合の詳細欄が表示されます。
       */
      setEmployee(response.data)
    } catch (error) {
      console.error(error)
      setErrorMessage('社員情報の取得に失敗しました。')
    }
  }

  /* d. 社員番号に応じた詳細検索の実行（EmployeeDetailPage.tsx）
     非同期関数（loadEmployee）の定義の後、return の前にあるコメント d の直後に
     useEffect を記述してください。
     1. 第1引数には引数のないアロー関数を指定し、社員番号（id）が undefined でない場合に限り、
        loadEmployee に id を渡して呼び出してください。
     2. 第2引数には、id を要素とする配列を指定してください。
     解説: 詳細画面を開いたときと社員番号が変わったときに、その番号の社員情報を取得します。
   */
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
              {/* m. 内線番号の表示（EmployeeDetailPage.tsx）
                  「内線番号」の直後にある <dd> 要素の仮の文字列 '未設定' を、
                  取得した社員の内線番号（employee.extension）を表示するJSXの式に置き換えてください。
                  解説: 内線番号は、詳細検索で取得した employee のプロパティです。
               */}
              <dd className="col-7">{employee.extension}</dd>
            </dl>
          </div>
        </div>
      )}
      <Link to="/exercise-5-4/employees" className="btn btn-secondary">社員一覧へ戻る</Link>
    </main>
  )
}
