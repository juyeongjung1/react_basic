// 演習 3.6. 登録ボタンから社員一覧へ移動する
// イベントハンドラーから一覧へ戻る操作を確認する画面

// b. useNavigateの読み込み（EmployeeRegisterPage.tsx）
// React Routerから `useNavigate` をインポートしてください。
import { Link } from 'react-router'

export default function EmployeeRegisterPage() {
  // c. 画面遷移用の関数の取得（EmployeeRegisterPage.tsx）
  // 関数コンポーネントの中で `useNavigate()` を呼び出し、戻り値を変数 `navigate` に格納してください。
  // a. 登録画面の確認（EmployeeRegisterPage.tsx）
  // 社員一覧の［社員登録］リンク、登録画面へのルート、登録画面の［キャンセル］リンクは実装済みです。`handleRegister` が［登録］ボタンのクリックイベントに指定されていることを確認してください。
  const handleRegister = () => {
    // d. 登録ボタンによる画面遷移（EmployeeRegisterPage.tsx）
    // `handleRegister` の中で `navigate` を呼び出し、`/exercise-3-6/employees` へ移動するようにしてください。
  }

  return (
    <main className="container mt-4">
      <h1>社員登録</h1>
      <p className="alert alert-info">この演習では、社員登録処理は行わず、画面遷移のみを確認します。</p>
      <div className="d-flex gap-2">
        <button type="button" className="btn btn-primary" onClick={handleRegister}>登録</button>
        <Link className="btn btn-secondary" to="/exercise-3-6/employees">キャンセル</Link>
      </div>
    </main>
  )
}
