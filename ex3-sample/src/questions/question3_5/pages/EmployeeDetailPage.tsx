// 演習 3.5. 社員番号をURLから取得する
// URLから受け取る社員番号を表示する画面

// c. URLパラメータの取得（EmployeeDetailPage.tsx）
// React Routerから `useParams` をインポートし、関数コンポーネントの中で呼び出してください。戻り値から分割代入で `id` を取り出します。
// 解説：useParamsで、一致したルートのURLパラメータを文字列で受け取る。
import { Link, useParams } from 'react-router'

export default function EmployeeDetailPage() {
  // c. URLパラメータの取得（EmployeeDetailPage.tsx）
  // React Routerから `useParams` をインポートし、関数コンポーネントの中で呼び出してください。戻り値から分割代入で `id` を取り出します。
  // 解説：useParamsで、一致したルートのURLパラメータを文字列で受け取る。
  const { id } = useParams()

  return (
    <main className="container mt-4">
      <h1>社員詳細</h1>
      {/* d. 社員番号の表示（EmployeeDetailPage.tsx）
          「社員番号：未設定」の「未設定」を、取得した `id` の値に置き換えてください。
          解説：URLから読み取った社員番号をJSXに埋め込む。 */}
      <p>社員番号：{id}</p>
      <p className="alert alert-info">この演習では、URLから社員番号を取得する処理を確認します。</p>
      <Link className="btn btn-secondary" to="/exercise-3-5/employees">社員一覧へ戻る</Link>
    </main>
  )
}
