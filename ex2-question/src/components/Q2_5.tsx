// 演習 2.5. 在席状況に応じて案内とボタンを切り替える

import { useState } from 'react'

export default function Q2_5() {
  // a. 初期値の確認
  // `isAtDesk` の初期値が `true` であることを確認してください。
  const [isAtDesk, setIsAtDesk] = useState(true)

  const markAway = () => {
    // b. 離席処理の実装
    // `markAway` で `if` を使い、在席中のときだけ `isAtDesk` を `false` に更新してください。
  }

  const returnToDesk = () => {
    setIsAtDesk(true)
  }

  return (
    <main className="container mt-4">
      <h1>社員の在席状況</h1>

      {/* c. 在席状況の表示
          三項演算子で「在席中」と「離席中」を表示し、文字色のクラスを `text-success fw-bold` と `text-danger fw-bold` に切り替えてください。 */}
      <p>
        在席状況：未設定
      </p>

      {/* d. 離席中の案内
          `&&` を使い、離席中だけ「緊急の連絡は電話でお願いします。」を赤字で表示してください。 */}

      {/* e. ボタンの有効・無効
          `disabled` を使い、離席中は［離席する］、在席中は［在席に戻る］を無効にしてください。 */}
      <button
        type="button"
        className="btn btn-outline-primary me-2"
        onClick={markAway}
      >
        離席する
      </button>
      <button
        type="button"
        className="btn btn-outline-primary"
        onClick={returnToDesk}
      >
        在席に戻る
      </button>
    </main>
  )
}
