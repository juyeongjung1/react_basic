/* 演習 6.3. 登録した社員を削除する　EmployeeDetailPage.tsx */

import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import axios from 'axios'

type EmployeeDetail = {
  id: number
  name: string
  department: string
  isAtDesk: number
  extension: string
}

export default function EmployeeDetailPage() {
  const navigate = useNavigate()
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

  async function handleDelete(employeeId: number) {
    /* b. 削除前の確認とキャンセル処理（EmployeeDetailPage.tsx）
       この下に、window.confirm() で引数の社員番号（employeeId）を含む
       確認メッセージを表示する処理を書いてください。
       社員番号105の場合は「社員番号105の社員情報を削除しますか？」とします。
       ［キャンセル］で戻り値が false になった場合は、return で処理を終了してください。
       解説: ［キャンセル］ではここで処理を終了するため、削除のリクエストは送信されません。
     */
    if (!window.confirm(`社員番号${employeeId}の社員情報を削除しますか？`)) {
      return
    }
    setErrorMessage('')
    try {
      /* c. 削除リクエストの送信（EmployeeDetailPage.tsx）
         この下に、axios.delete() でDELETEリクエストを送信し、await で完了を待つ処理を書いてください。
         第1引数には、'/api/employees/' の末尾に
         社員番号（employeeId）を埋め込んだパスをテンプレートリテラルで指定してください。
         解説: パスに削除対象の社員番号を含めるため、この処理ではリクエストボディを使いません。
       */
      await axios.delete(`/api/employees/${employeeId}`)
      /* j. 削除結果の表示と一覧画面への移動（EmployeeDetailPage.tsx）
         この下に、削除が完了した後の処理を順に書いてください。
         1. alert() で '社員を削除しました。' と表示してください。
         2. navigate に '/exercise-6-3/employees' を渡し、社員一覧に移動してください。
         解説: 削除が完了してから一覧に戻ると、残っている社員だけが再取得されます。
       */
      alert('社員を削除しました。')
      navigate('/exercise-6-3/employees')
    } catch (error) {
      console.error(error)
      setErrorMessage('社員情報の削除に失敗しました。')
    }
  }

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
            <Link to={`/exercise-6-3/employees/${employee.id}/edit`} className="btn btn-primary">編集</Link>
            {/* a. 削除ボタンの設定（EmployeeDetailPage.tsx）
                ［削除］ボタンの開始タグを閉じる > の前に onClick を追加してください。
                引数のないアロー関数を指定し、クリックしたときに社員を削除する関数（handleDelete）に、
                表示中の社員番号（employee.id）を渡してください。
                解説: アロー関数を渡すと、クリックしたときに handleDelete が呼び出されます。
                      画面を表示した時点では実行しません。
             */}
            <button type="button" className="btn btn-danger ms-2"
              onClick={() => handleDelete(employee.id)}>削除</button>
          </div>
        </div>
      )}
      <Link to="/exercise-6-3/employees" className="btn btn-secondary">社員一覧へ戻る</Link>
    </main>
  )
}
