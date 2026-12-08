// 演習 3.6. 登録ボタンから社員一覧へ移動する
// イベントハンドラーから一覧へ戻る操作を確認する画面

/* c. 画面遷移用の関数の取得（EmployeeRegisterPage.tsx）
   React Routerの useNavigate は読み込み済みです。
   関数コンポーネント内で useNavigate() を呼び出し、戻り値を画面遷移用の関数（navigate）として定数に格納してください。
 */
/* e. キャンセル用リンクの確認（EmployeeRegisterPage.tsx）
   登録を取り消して一覧に戻れるよう、［キャンセル］を Link で用意してあります。
   to に '/exercise-3-6/employees' が指定されていることを確認してください。
 */
import { Link, useNavigate } from 'react-router'

export default function EmployeeRegisterPage() {
  /* c. 画面遷移用の関数の取得（EmployeeRegisterPage.tsx）
     React Routerの useNavigate は読み込み済みです。
     関数コンポーネント内で useNavigate() を呼び出し、戻り値を画面遷移用の関数（navigate）として定数に格納してください。
   */

  /* d. 社員一覧へ戻る関数の作成（EmployeeRegisterPage.tsx）
     社員一覧へ戻る関数（handleRegister）を引数なしで作成してください。
     関数内で画面遷移用の関数（navigate）に '/exercise-3-6/employees' を渡して呼び出してください。
     ［登録］ボタンの onClick に handleRegister を指定してください。
   */

  return (
    <main className="container mt-4">
      <h1>社員登録</h1>
      <p className="alert alert-info">この演習では、社員登録処理は行わず、画面遷移のみを確認します。</p>
      <div className="d-flex gap-2">
        <button
          /* d. 社員一覧へ戻る関数の作成（EmployeeRegisterPage.tsx）
             社員一覧へ戻る関数（handleRegister）を引数なしで作成してください。
             関数内で画面遷移用の関数（navigate）に '/exercise-3-6/employees' を渡して呼び出してください。
             ［登録］ボタンの onClick に handleRegister を指定してください。
           */
          type="button" className="btn btn-primary"
        >登録</button>
        <Link
          /* e. キャンセル用リンクの確認（EmployeeRegisterPage.tsx）
             登録を取り消して一覧に戻れるよう、［キャンセル］を Link で用意してあります。
             to に '/exercise-3-6/employees' が指定されていることを確認してください。
           */
          className="btn btn-secondary" to="/exercise-3-6/employees"
        >キャンセル</Link>
      </div>
    </main>
  )
}
