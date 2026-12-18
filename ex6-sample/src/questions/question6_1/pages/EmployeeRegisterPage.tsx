/* 演習 6.1. 社員を登録する　EmployeeRegisterPage.tsx */

import { useState } from 'react'
/* a. FormEventのインポート（EmployeeRegisterPage.tsx）
   この下に、'react' からフォームの送信イベントの型 FormEvent を読み込む文を書いてください。
   型専用の名前付きインポート（import type）を使い、useState のインポートは残してください。
   解説: FormEvent は、フォームの送信時に受け取る引数の型を指定するために使います。
 */
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import axios from 'axios'

export default function EmployeeRegisterPage() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [department, setDepartment] = useState('開発部')
  const [isAtDesk, setIsAtDesk] = useState('1')
  const [extension, setExtension] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  /* b. 送信イベントの受け取り（EmployeeRegisterPage.tsx）
     社員を登録する非同期関数（handleRegister）の丸括弧の中に、
     送信イベントを受け取る引数（event）を追加してください。
     型には FormEvent<HTMLFormElement> を指定してください。
     解説: form要素の送信イベントが引数 event に渡されます。
   */
  async function handleRegister(event: FormEvent<HTMLFormElement>) {
    /* c. フォームの標準動作の抑止（EmployeeRegisterPage.tsx）
       この下に、引数 event の preventDefault() を呼び出す処理を書いてください。
       フォームの送信によるページの再読み込みを防ぎます。
       解説: ブラウザーの標準の送信を止めてから、Axiosで登録データを送信します。
     */
    event.preventDefault()
    setErrorMessage('')

    /* f. 登録データの作成（EmployeeRegisterPage.tsx）
       この下に、4つの入力値をまとめたオブジェクトを作成し、定数 newEmployee に格納してください。
       在席状況だけを Number() で数値に変換してください。
       社員番号は自動採番します。
       詳細は、演習ガイドの演習6.1（手順 f）の登録データの表を参照してください。
       解説: 在席状況は数値で保存します。
             内線番号は先頭の0も残せるように文字列のまま扱います。
     */
    const newEmployee = {
      name: name,
      department: department,
      isAtDesk: Number(isAtDesk),
      extension: extension
    }

    try {
      /* g. 登録データの送信（EmployeeRegisterPage.tsx）
         この下に、axios.post() を使ってPOSTリクエストを送信する処理を書いてください。
         第1引数に '/api/employees'、第2引数に登録データ（newEmployee）を指定し、
         await で受け取ったレスポンスを定数 response に格納してください。
         解説: 第2引数のオブジェクトがJSON形式でリクエストボディに入ります。
       */
      const response = await axios.post('/api/employees', newEmployee)
      /* n. 登録した社員番号の表示（EmployeeRegisterPage.tsx）
         この下に、alert() で登録完了のメッセージを表示する処理を書いてください。
         「社員を登録しました。社員番号：」に、APIが返した社員番号（response.data.id）を続けてください。
         解説: 画面に表示する番号は登録結果から取得します。
               一覧の件数や固定の番号は使いません。
       */
      alert(`社員を登録しました。社員番号：${response.data.id}`)
      /* o. 登録後の画面遷移（EmployeeRegisterPage.tsx）
         この下に、navigate に '/exercise-6-1/employees' を渡して社員一覧へ移動する処理を書いてください。
         解説: 社員一覧が開くと再び全件検索が実行され、登録した社員も表示されます。
       */
      navigate('/exercise-6-1/employees')
    } catch (error) {
      console.error(error)
      setErrorMessage('社員情報の登録に失敗しました。')
    }
  }

  return (
    <main className="container mt-4">
      <h1>社員登録</h1>
      {errorMessage !== '' && (
        <p className="alert alert-danger" role="alert">{errorMessage}</p>
      )}
      {/* d. 登録フォームの送信処理（EmployeeRegisterPage.tsx）
          <form> の開始タグを閉じる > の前に onSubmit を追加し、
          社員を登録する関数（handleRegister）を指定してください。
          解説: フォームの送信時にReactが handleRegister を呼び出します。
       */}
      <form className="card p-4" style={{ maxWidth: '520px' }} onSubmit={handleRegister}>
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
          <Link to="/exercise-6-1/employees" className="btn btn-secondary">キャンセル</Link>
          {/* e. 登録ボタンの設定（EmployeeRegisterPage.tsx）
              ［登録］ボタンの type 属性を "button" から "submit" に変更してください。
              解説: クリックするとボタンを含むフォームの送信イベントが発生します。
           */}
          <button type="submit" className="btn btn-primary">登録</button>
        </div>
      </form>
    </main>
  )
}
