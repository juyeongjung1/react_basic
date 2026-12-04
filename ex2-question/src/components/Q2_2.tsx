// 演習 2.2. プロフィール画面に社員情報を表示する

import { useState } from 'react'

const workplaces = {
  initial: { workLocation: '未設定', photoUrl: '/images/photo1.png', workLocationClass: '' },
  office: { workLocation: '新宿オフィス', photoUrl: '/images/photo2.png', workLocationClass: 'text-primary fw-bold' },
  remote: { workLocation: '在宅勤務', photoUrl: '/images/photo3.png', workLocationClass: 'text-danger fw-bold' }
}

export default function Q2_2() {
  // 出勤場所を切り替える処理は実装済みです。
  const [workplace, setWorkplace] = useState(workplaces.initial)
  const employee = {
    name: '田中 太郎',
    department: '開発部',
    ...workplace
  }

  return (
    <main className="container mt-4">
      <h1>社員情報</h1>
      {/* a. プロフィール画像の設定
          `<img>` の `src` に `employee.photoUrl`、`alt` に `employee.name` を指定してください。 */}
      <img width={140} />

      {/* b. 氏名と部署の表示
          氏名と部署の「未設定」を、それぞれ `employee.name` と `employee.department` の値に置き換えてください。 */}
      <p>氏名：未設定</p>
      <p>部署：未設定</p>

      {/* c. 出勤場所の表示
          出勤場所の「未設定」を、`employee.workLocation` の値に置き換えてください。 */}
      {/* d. 出勤場所の文字色
          出勤場所を表示する `<p>` の `className` に `employee.workLocationClass` を指定してください。 */}
      <p>出勤場所：未設定</p>

      <hr />
      <h2>本日の出勤場所</h2>
      <button type="button" className="btn btn-outline-primary me-2" onClick={() => setWorkplace(workplaces.office)}>
        オフィス
      </button>
      <button type="button" className="btn btn-outline-primary" onClick={() => setWorkplace(workplaces.remote)}>
        リモートワーク
      </button>
    </main>
  )
}
