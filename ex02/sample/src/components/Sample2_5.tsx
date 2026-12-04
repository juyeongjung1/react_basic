import { useState } from 'react'

export default function Sample2_5() {
  const [isAtDesk, setIsAtDesk] = useState(false)

  const markAway = () => {
    if (isAtDesk) {
      setIsAtDesk(false)
    }
  }

  const returnToDesk = () => {
    setIsAtDesk(true)
  }

  return (
    <main className="container mt-4">
      <h1>社員の在席状況</h1>

      <p className={isAtDesk ? 'text-success fw-bold' : 'text-danger fw-bold'}>
        在席状況：{isAtDesk ? '在席中' : '離席中'}
      </p>

      {!isAtDesk && (
        <p className="text-danger">緊急の連絡は電話でお願いします。</p>
      )}

      <button
        type="button"
        className="btn btn-outline-primary me-2"
        onClick={markAway}
        disabled={!isAtDesk}
      >
        離席する
      </button>
      <button
        type="button"
        className="btn btn-outline-primary"
        onClick={returnToDesk}
        disabled={isAtDesk}
      >
        在席に戻る
      </button>
    </main>
  )
}
