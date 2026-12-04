// 演習 3.6. 登録ボタンから社員一覧へ移動する
// URLから受け取る社員番号を表示する画面

import { Link, useParams } from 'react-router'

export default function EmployeeDetailPage() {
  const { id } = useParams()

  return (
    <main className="container mt-4">
      <h1>社員詳細</h1>
      <p>社員番号：{id}</p>
      <p className="alert alert-info">この演習では、URLから社員番号を取得する処理を確認します。</p>
      <Link className="btn btn-secondary" to="/exercise-3-6/employees">社員一覧へ戻る</Link>
    </main>
  )
}
