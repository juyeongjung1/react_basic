import { useState } from 'react'

export default function Q2_7() {
  // ➀ 確認：申込者名、受取方法、領収書の要否に対応する3つのstateと、それぞれの更新用関数を確認してください。
  const [applicant, setApplicant] = useState('')
  const [pickup, setPickup] = useState('売店受取')
  const [needsReceipt, setNeedsReceipt] = useState(false)

  const clearForm = () => {
    setApplicant('')
    setPickup('売店受取')
    setNeedsReceipt(false)
  }

  return (
    <main className="container mt-4">
      <h1>教材の受取申込</h1>

      <div className="mb-3">
        <label htmlFor="applicant" className="form-label">申込者名</label>
        {/* ➁ 実装：申込者名の input に value と onChange を追加し、入力値と applicant を連動させてください。 */}
        <input
          id="applicant"
          type="text"
          className="form-control"
        />
      </div>

      <div className="mb-3">
        <label htmlFor="pickup" className="form-label">受取方法</label>
        {/* ➂ 実装：受取方法の select に value と onChange を追加し、選択値と pickup を連動させてください。 */}
        <select
          id="pickup"
          className="form-select"
        >
          <option value="売店受取">売店受取</option>
          <option value="教室配送">教室配送</option>
        </select>
      </div>

      <div className="form-check mb-3">
        {/* ➃ 実装：領収書の input に checked と onChange を追加し、チェックの有無と needsReceipt を連動させてください。 */}
        <input
          id="needsReceipt"
          type="checkbox"
          className="form-check-input"
        />
        <label htmlFor="needsReceipt" className="form-check-label">領収書が必要</label>
      </div>

      {/* ➄ 確認：［入力をクリア］が clearForm を呼び、3つのstateを初期値に戻すことを確認してください。 */}
      <button type="button" className="btn btn-secondary mb-3" onClick={clearForm}>
        入力をクリア
      </button>

      <h2 className="h5">入力内容の確認</h2>
      {/* ➅ 実装：確認欄に申込者名、受取方法、領収書の要否を表示してください。
          申込者名が空なら「未入力」、領収書は三項演算子で「必要」か「不要」とします。 */}
      <p>申込者名：</p>
      <p>受取方法：</p>
      <p>領収書：</p>
    </main>
  )
}
