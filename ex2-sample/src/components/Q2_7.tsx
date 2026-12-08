// 演習 2.7. 社員登録フォームと確認欄を作る

// a. フォームのstateの定義
// Reactから useState をインポートし、次の3つのstateを定義してください。
// | state名 | 更新用関数名 | 初期値 |
// | --- | --- | --- |
// | name | setName | 空文字列 |
// | department | setDepartment | 「未設定」 |
// | hasReactExperience | setHasReactExperience | false |
// 解説：フォームの各入力値をReactで保持するためのHookを読み込みます。
import { useState } from 'react'

export default function Q2_7() {
  // a. フォームのstateの定義
  // Reactから useState をインポートし、次の3つのstateを定義してください。
  // | state名 | 更新用関数名 | 初期値 |
  // | --- | --- | --- |
  // | name | setName | 空文字列 |
  // | department | setDepartment | 「未設定」 |
  // | hasReactExperience | setHasReactExperience | false |
  // 解説：氏名と部署は文字列で、チェックの有無は真偽値で管理します。
  const [name, setName] = useState('')
  const [department, setDepartment] = useState('未設定')
  const [hasReactExperience, setHasReactExperience] = useState(false)

  // e. 入力内容のクリア処理
  // 引数のない clearForm 関数を作成し、3つのstateをそれぞれaの初期値に戻してください。
  // ［入力をクリア］ボタンをクリックしたときに、この関数が実行されるようにしてください。
  // 解説：3つのstateに初期値を設定すると、入力欄と確認欄の両方が初期表示に戻ります。
  const clearForm = () => {
    setName('')
    setDepartment('未設定')
    setHasReactExperience(false)
  }

  return (
    <main className="container mt-4">
      <h1>社員登録</h1>

      <div className="mb-3">
        <label htmlFor="employeeName" className="form-label">氏名</label>
        <input
          /* b. 氏名入力
           * 氏名の input に value と onChange を設定し、入力欄と name を連動させてください。
           * 解説：valueで表示とstateを揃え、入力時にはvalueから新しい文字列を取得します。
           */
          id="employeeName"
          type="text"
          className="form-control"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </div>

      <div className="mb-3">
        <label htmlFor="department" className="form-label">部署</label>
        <select
          /* c. 部署選択
           * 部署の select に value と onChange を設定し、選択値と department を連動させてください。
           * 解説：選択したoptionのvalueを読み取り、部署を更新します。
           */
          id="department"
          className="form-select"
          value={department}
          onChange={(event) => setDepartment(event.target.value)}
        >
          <option value="未設定">未設定</option>
          <option value="営業部">営業部</option>
          <option value="開発部">開発部</option>
          <option value="総務部">総務部</option>
        </select>
      </div>

      <div className="form-check mb-3">
        <input
          /* d. チェックボックス
           * Reactの経験を選ぶ input に checked と onChange を設定し、チェックの有無と hasReactExperience を連動させてください。
           * 解説：チェックボックスはcheckedの真偽値を読み書きします。
           */
          id="hasReactExperience"
          type="checkbox"
          className="form-check-input"
          checked={hasReactExperience}
          onChange={(event) => setHasReactExperience(event.target.checked)}
        />
        <label htmlFor="hasReactExperience" className="form-check-label">Reactの経験あり</label>
      </div>

      <button
        /* e. 入力内容のクリア処理
         * 引数のない clearForm 関数を作成し、3つのstateをそれぞれaの初期値に戻してください。
         * ［入力をクリア］ボタンをクリックしたときに、この関数が実行されるようにしてください。
         * 解説：クリック時にクリア関数を呼び、まとめて値を戻します。
         */
        type="button" className="btn btn-secondary mb-3" onClick={clearForm}
      >
        入力をクリア
      </button>

      <h2
        /* f. 確認欄の表示
         * 氏名と部署を確認欄に表示してください。
         * 氏名が空文字列の場合は「未入力」と表示します。
         * Reactの経験は三項演算子で「あり」と「なし」を切り替えてください。
         * 解説：氏名が空のときは未入力、Reactの経験は真偽値に応じてあり・なしを表示します。
         */
        className="h5"
      >入力内容の確認</h2>
      <p>氏名：{name || '未入力'}</p>
      <p>部署：{department}</p>
      <p>Reactの経験：{hasReactExperience ? 'あり' : 'なし'}</p>
    </main>
  )
}
