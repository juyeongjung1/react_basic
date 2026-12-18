/* 演習 6.2. 社員情報を更新する　EmployeeEditPage.tsx */

import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import axios from 'axios'

type EmployeeDetail = {
  id: number
  name: string
  department: string
  isAtDesk: number
  extension: string
}

export default function EmployeeEditPage() {
  /* b. 社員番号の取得の確認（EmployeeEditPage.tsx）
     useParams() の戻り値から、編集対象の社員番号（id）を取り出していることを確認してください。
     解説: 画面のパスに含まれる社員番号を文字列として受け取ります。
   */
  const { id } = useParams()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [department, setDepartment] = useState('開発部')
  const [isAtDesk, setIsAtDesk] = useState('1')
  const [extension, setExtension] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [loaded, setLoaded] = useState(false)

  async function loadEmployee(employeeId: string) {
    setLoaded(false)
    setErrorMessage('')
    try {
      /* d. 詳細検索の送信先の確認（EmployeeEditPage.tsx）
         loadEmployee 内の axios.get() の第1引数に、'/api/employees/' の末尾に
         社員番号（employeeId）を付けたパスが指定されていることを確認してください。
         社員番号105の場合は '/api/employees/105' にGETリクエストを送信します。
         解説: 第5章の詳細検索を使い、保存済みの値を1名分取得しています。
       */
      const response = await axios.get<EmployeeDetail>(`/api/employees/${employeeId}`)
      const employee = response.data
      /* e. 編集フォームへの初期値の設定（EmployeeEditPage.tsx）
         この下に、定数 employee に格納した社員情報を4つのstateに反映する処理を書いてください。
         後続の setLoaded(true) はそのまま残してください。
         詳細は、演習ガイドの演習6.2（手順 e）の初期値の表を参照してください。
         解説: 在席状況の選択肢の値は文字列です。
               取得した数値を文字列に変換してから設定します。
       */
      setName(employee.name)
      setDepartment(employee.department)
      setIsAtDesk(String(employee.isAtDesk))
      setExtension(employee.extension)
      setLoaded(true)
    } catch (error) {
      console.error(error)
      setErrorMessage('社員情報の取得に失敗しました。')
    }
  }

  useEffect(() => {
    if (id !== undefined) {
      /* c. 編集画面を開いたときの処理の確認（EmployeeEditPage.tsx）
         useEffect 内で、loadEmployee に社員番号（id）を渡していることを確認してください。
         解説: 初めて編集画面を開いたときと社員番号が変わったときに、その社員の情報を取得します。
       */
      loadEmployee(id)
    }
  }, [id])

  async function handleUpdate(event: FormEvent<HTMLFormElement>) {
    /* g. フォームの標準動作の確認（EmployeeEditPage.tsx）
       handleUpdate の先頭で event.preventDefault() を呼び出していることを確認してください。
       解説: 編集画面を再読み込みせずに、更新の結果を待つことができます。
     */
    event.preventDefault()
    if (id === undefined || !loaded) return
    setErrorMessage('')

    const updatedEmployee = {
      name: name,
      department: department,
      /* h. 更新データの確認（EmployeeEditPage.tsx）
         更新データ（updatedEmployee）を作成するとき、
         在席状況（isAtDesk）を Number() で数値に戻していることを確認してください。
         解説: 送信時には、画面の選択値をデータベースで扱う数値に戻します。
       */
      isAtDesk: Number(isAtDesk),
      extension: extension
    }

    try {
      /* i. 更新データの送信（EmployeeEditPage.tsx）
         この下に、axios.put() でPUTリクエストを送信し、await で完了を待つ処理を書いてください。
         第1引数には、'/api/employees/' の末尾に
         社員番号（id）を埋め込んだパスをテンプレートリテラルで指定してください。
         第2引数には更新データ（updatedEmployee）を指定してください。
         解説: 更新する社員はパスで指定し、新しい値はボディに入れます。
               成功時にレスポンスボディは返りません。
       */
      await axios.put(`/api/employees/${id}`, updatedEmployee)
      /* p. 更新結果の表示と詳細画面への移動（EmployeeEditPage.tsx）
         この下に、更新が完了した後の処理を順に書いてください。
         1. alert() で '社員情報を更新しました。' と表示してください。
         2. navigate に、'/exercise-6-2/employees/' の末尾に社員番号（id）を埋め込んだパスを渡し、
            更新した社員の詳細画面に移動してください。
         解説: 更新前から持っている id で詳細画面を開きます。
               詳細画面では保存した値を改めて取得します。
       */
      alert('社員情報を更新しました。')
      navigate(`/exercise-6-2/employees/${id}`)
    } catch (error) {
      console.error(error)
      setErrorMessage('社員情報の更新に失敗しました。')
    }
  }

  return (
    <main className="container mt-4">
      <h1>社員編集</h1>
      {errorMessage !== '' && (
        <p className="alert alert-danger" role="alert">{errorMessage}</p>
      )}
      {loaded && id !== undefined && (
        <>
          <p>社員番号：{id}</p>
          {/* f. 保存時に実行する関数の確認（EmployeeEditPage.tsx）
              編集フォームの onSubmit に更新用の関数（handleUpdate）が指定されていることを確認
              してください。
              解説: ［保存］をクリックしてフォームを送信すると handleUpdate が実行されます。
           */}
          <form className="card p-4" style={{ maxWidth: '520px' }} onSubmit={handleUpdate}>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">氏名</label>
              <input id="name" type="text" className="form-control"
                value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className="mb-3">
              <label htmlFor="department" className="form-label">部署</label>
              <select id="department" className="form-select"
                value={department} onChange={(e) => setDepartment(e.target.value)}>
                <option value="開発部">開発部</option>
                <option value="総務部">総務部</option>
                <option value="営業部">営業部</option>
              </select>
            </div>
            <div className="mb-3">
              <label htmlFor="isAtDesk" className="form-label">在席状況</label>
              <select id="isAtDesk" className="form-select"
                value={isAtDesk} onChange={(e) => setIsAtDesk(e.target.value)}>
                <option value="1">在席中</option>
                <option value="0">離席中</option>
              </select>
            </div>
            <div className="mb-3">
              <label htmlFor="extension" className="form-label">内線番号（4桁）</label>
              <input id="extension" type="text" className="form-control" inputMode="numeric"
                pattern="[0-9]{4}" maxLength={4} required
                value={extension} onChange={(e) => setExtension(e.target.value)} />
            </div>
            <div className="d-flex justify-content-end gap-2">
              <Link to={`/exercise-6-2/employees/${id}`} className="btn btn-secondary">キャンセル</Link>
              <button type="submit" className="btn btn-primary">保存</button>
            </div>
          </form>
        </>
      )}
      {!loaded && <Link to="/exercise-6-2/employees" className="btn btn-secondary">社員一覧へ戻る</Link>}
    </main>
  )
}
