import { useState } from 'react'

export default function Sample2_7() {
  const [applicant, setApplicant] = useState('')
  const [pickup, setPickup] = useState('窓口受取')
  const [needsReceipt, setNeedsReceipt] = useState(false)

  const clearForm = () => {
    setApplicant('')
    setPickup('窓口受取')
    setNeedsReceipt(false)
  }

  return (
    <main className="container mt-4">
      <h1>教材の受取申込</h1>

      <div className="mb-3">
        <label htmlFor="applicant" className="form-label">申込者名</label>
        <input
          id="applicant"
          type="text"
          className="form-control"
          value={applicant}
          onChange={(event) => setApplicant(event.target.value)}
        />
      </div>

      <div className="mb-3">
        <label htmlFor="pickup" className="form-label">受取方法</label>
        <select
          id="pickup"
          className="form-select"
          value={pickup}
          onChange={(event) => setPickup(event.target.value)}
        >
          <option value="窓口受取">窓口受取</option>
          <option value="ロッカー受取">ロッカー受取</option>
        </select>
      </div>

      <div className="form-check mb-3">
        <input
          id="needsReceipt"
          type="checkbox"
          className="form-check-input"
          checked={needsReceipt}
          onChange={(event) => setNeedsReceipt(event.target.checked)}
        />
        <label htmlFor="needsReceipt" className="form-check-label">領収書が必要</label>
      </div>

      <button type="button" className="btn btn-secondary mb-3" onClick={clearForm}>
        入力をクリア
      </button>

      <h2 className="h5">入力内容の確認</h2>
      <p>申込者名：{applicant || '未入力'}</p>
      <p>受取方法：{pickup}</p>
      <p>領収書：{needsReceipt ? '必要' : '不要'}</p>
    </main>
  )
}
