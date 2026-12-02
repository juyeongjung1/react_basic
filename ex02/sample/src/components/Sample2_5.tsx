import { useState } from 'react'

export default function Sample2_5() {
  const [remaining, setRemaining] = useState(2)

  const reserveSlot = () => {
    if (remaining > 0) {
      setRemaining(remaining - 1)
    }
  }

  return (
    <main className="container mt-4">
      <h1>教材の申込枠</h1>
      <p>残数：{remaining}枠</p>

      <p>受付状況：{remaining > 0 ? '受付中' : '受付終了'}</p>
      <p className={remaining > 0 ? 'text-success fw-bold' : 'text-danger fw-bold'}>
        {remaining > 0 ? '申し込めます' : '申し込めません'}
      </p>

      {remaining === 1 && (
        <p className="alert alert-warning">残り1枠です</p>
      )}

      <button
        type="button"
        className="btn btn-primary"
        onClick={reserveSlot}
        disabled={remaining === 0}
      >
        1枠申し込む
      </button>
    </main>
  )
}
