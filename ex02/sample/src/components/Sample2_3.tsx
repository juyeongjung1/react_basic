import { useState } from 'react'

export default function Sample2_3() {
  const pricePerBook = 200

  const [bookCount, setBookCount] = useState(1)

  const addBooks = () => {
    setBookCount(bookCount + 1)
  }

  return (
    <main className="container mt-4">
      <h1>教材の注文数</h1>
      <p>1冊の単価：{pricePerBook}円</p>

      <p>注文数：{bookCount}冊</p>
      <p>小計：{pricePerBook * bookCount}円</p>

      <button type="button" className="btn btn-primary" onClick={addBooks}>
        1冊追加
      </button>
    </main>
  )
}
