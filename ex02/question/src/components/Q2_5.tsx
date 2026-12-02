import { useState } from 'react'

export default function Q2_5() {
  // ➀ 確認：残数 remaining の初期値が3であることを確認してください。
  const [remaining, setRemaining] = useState(3)

  const reserveSlot = () => {
    // ➁ 実装：reserveSlot 内で if 文を使い、残数が0より多い場合だけ1枠減らしてください。
  }

  return (
    <main className="container mt-4">
      <h1>教材の申込枠</h1>
      <p>残数：{remaining}枠</p>

      {/* ➂ 実装：三項演算子で「受付中」か「受付終了」と表示してください。
          案内文も「申し込めます」か「申し込めません」に切り替え、クラスを text-success fw-bold か text-danger fw-bold にしてください。 */}
      <p>受付状況：未設定</p>
      <p className="text-muted fw-bold">
        未設定
      </p>

      {/* ➃ 実装：&& を使い、残数が1枠のときだけ「残り1枠です」と表示してください。
          <p> のクラスは alert alert-warning とします。 */}

      {/* ➄ 実装：［1枠申し込む］に disabled を追加し、残数が0枠のときだけ無効にしてください。 */}
      <button
        type="button"
        className="btn btn-primary"
        onClick={reserveSlot}
      >
        1枠申し込む
      </button>
    </main>
  )
}
