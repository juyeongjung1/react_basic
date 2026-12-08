// 演習 2.2. プロフィール画面に社員情報を表示する

import { useState } from 'react'

// a. 出勤場所ごとのデータの確認
// workplaces には、初期状態・オフィス勤務・在宅勤務で使用する出勤場所、画像のパス、文字色のクラスが定義されています。
// 各ボタンで使用されるデータの内容を確認してください。
// 出勤場所を切り替える処理は実装済みです。
// この処理は後の節で学習する内容を含むため、変更する必要はありません。
// 解説：勤務先ごとの場所・写真・文字色をひとまとめにして、同時に切り替えます。
const workplaces = {
  initial: { workLocation: '未設定', photoUrl: '/images/photo1.png', workLocationClass: '' },
  office: { workLocation: '新宿オフィス', photoUrl: '/images/photo2.png', workLocationClass: 'text-primary fw-bold' },
  remote: { workLocation: '在宅勤務', photoUrl: '/images/photo3.png', workLocationClass: 'text-danger fw-bold' }
}

export default function Q2_2() {
  // 出勤場所を切り替える処理は実装済みです。
  const [workplace, setWorkplace] = useState(workplaces.initial)
  const employee = {
    // b. 社員情報の定義
    // オブジェクト employee に、name（氏名）と department（部署）のプロパティを追加し、それぞれ「田中 太郎」、「開発部」を設定してください。
    // 出勤場所・画像のパス・文字色の情報を取り込むために用意されている記述は、そのまま使用してください。
    // 解説：氏名と部署は勤務先に依存しないため、employeeに直接定義します。
    name: '田中 太郎',
    department: '開発部',
    ...workplace
  }

  return (
    <main className="container mt-4">
      <h1>社員情報</h1>
      <img
        /* c. プロフィール画像の設定
         * <img> の src に employee の画像のパス、alt に氏名を指定してください。
         * 解説：srcで写真を選び、altには画像の代わりに伝える社員名を設定します。
         */
        src={employee.photoUrl} alt={employee.name} width={140}
      />

      <p
        /* d. 氏名と部署の表示
         * 氏名と部署の「未設定」を、それぞれ employee の氏名と部署の値に置き換えてください。
         * 解説：同じ社員オブジェクトから、それぞれの欄に対応する値を取り出します。
         */
      >氏名：{employee.name}</p>
      <p>部署：{employee.department}</p>

      <p
        /* e. 出勤場所の表示
         * 出勤場所の「未設定」を、employee の出勤場所の値に置き換えてください。
         * 解説：勤務先の切り替えで新しい出勤場所が表示されます。
         */
        /* f. 出勤場所の文字色
         * 出勤場所を表示する <p> の className に、employee の文字色のクラスを指定してください。
         * 解説：勤務先ごとに用意したBootstrapのクラスで文字色と太さが決まります。
         */
        className={employee.workLocationClass}
      >出勤場所：{employee.workLocation}</p>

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
