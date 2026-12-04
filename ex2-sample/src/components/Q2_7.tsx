// 演習 2.7. 社員登録フォームと確認欄を作る

import { useState } from 'react'

export default function Q2_7() {
  // a. フォームの初期値の確認
  // `name`、`department`、`hasReactExperience` と、それぞれの更新用関数を確認してください。
  // 解説：文字列の氏名・部署と、真偽値のReactの経験を別々のstateで持つ。
  const [name, setName] = useState('')
  const [department, setDepartment] = useState('未設定')
  const [hasReactExperience, setHasReactExperience] = useState(false)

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
        {/* b. 氏名入力
            氏名の `input` に `value` と `onChange` を指定し、入力値と `name` を連動させてください。
            解説：valueで表示をstateと揃え、変更時に入力値をstateへ反映する。 */}
        <input
          id="employeeName"
          type="text"
          className="form-control"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </div>

      <div className="mb-3">
        <label htmlFor="department" className="form-label">部署</label>
        {/* c. 部署選択
            部署の `select` に `value` と `onChange` を指定し、選択値と `department` を連動させてください。
            解説：選択肢のvalueを取得し、現在の部署を更新する。 */}
        <select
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
        {/* d. チェックボックス
            Reactの経験を選ぶ `input` に `checked` と `onChange` を指定し、チェックの有無と `hasReactExperience` を連動させてください。
            解説：チェックボックスはvalueではなくcheckedの真偽値をstateに反映する。 */}
        <input
          id="hasReactExperience"
          type="checkbox"
          className="form-check-input"
          checked={hasReactExperience}
          onChange={(event) => setHasReactExperience(event.target.checked)}
        />
        <label htmlFor="hasReactExperience" className="form-check-label">Reactの経験あり</label>
      </div>

      {/* e. 初期値に戻す操作の確認
          ［入力をクリア］が `clearForm` を呼び、3つのstateを初期値に戻すことを確認してください。
          解説：初期値をstateに設定すると、連動する入力欄も初期表示に戻る。 */}
      <button type="button" className="btn btn-secondary mb-3" onClick={clearForm}>
        入力をクリア
      </button>

      <h2 className="h5">入力内容の確認</h2>
      {/* f. 確認欄の表示
          氏名と部署を確認欄に表示し、氏名が空なら「未入力」としてください。Reactの経験は三項演算子で「あり」と「なし」に切り替えてください。
          解説：氏名が空なら「未入力」、経験は真偽値に応じた文言を表示する。 */}
      <p>氏名：{name || '未入力'}</p>
      <p>部署：{department}</p>
      <p>Reactの経験：{hasReactExperience ? 'あり' : 'なし'}</p>
    </main>
  )
}
