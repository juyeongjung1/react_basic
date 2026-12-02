// ➀ 確認：useState を react からインポートしていることを確認してください。
import { useState } from 'react'

export default function Q2_3() {
  const pricePerBook = 180

  // ➁ 実装：仮の宣言を useState に置き換えてください。
  // 初期値を2、state名を bookCount、更新用関数名を setBookCount とします。
  let bookCount = 2

  const addBooks = () => {
    // ➂ 実装：addBooks 内で setBookCount を呼び、注文数を2冊増やしてください。
  }

  return (
    <main className="container mt-4">
      <h1>教材の注文数</h1>
      <p>1冊の単価：{pricePerBook}円</p>

      {/* ➃ 実装：注文数欄に bookCount を、小計欄に1冊の単価と注文数を掛けた結果を表示してください。 */}
      <p>注文数：未設定冊</p>
      <p>小計：未設定円</p>

      {/* ➄ 確認：［2冊追加］の onClick に addBooks が指定されていることを確認してください。 */}
      <button type="button" className="btn btn-primary" onClick={addBooks}>
        2冊追加
      </button>
    </main>
  )
}
