import { useState } from 'react'

export default function Q2_4() {
  const [pickup, setPickup] = useState('未選択')

  // ➀ 確認：choosePickup が引数の値で pickup を更新することを確認してください。
  const choosePickup = (method: string) => {
    setPickup(method)
  }

  // ➁ 確認：clearPickup が受取方法を「未選択」に戻すことを確認してください。
  const clearPickup = () => {
    setPickup('未選択')
  }

  return (
    <main className="container mt-4">
      <h1>受取方法の選択</h1>
      <p>受取方法：{pickup}</p>

      {/* ➂ 実装：［売店で受け取る］に onClick を追加し、クリック時に choosePickup に「売店受取」を渡してください。 */}
      <button
        type="button"
        className="btn btn-outline-primary me-2"
      >
        売店で受け取る
      </button>

      {/* ➃ 実装：［教室へ届ける］に onClick を追加し、クリック時に choosePickup に「教室配送」を渡してください。 */}
      <button
        type="button"
        className="btn btn-outline-primary me-2"
      >
        教室へ届ける
      </button>

      {/* ➄ 実装：［選択を解除］に onClick を追加し、clearPickup を指定してください。 */}
      <button
        type="button"
        className="btn btn-secondary"
      >
        選択を解除
      </button>
    </main>
  )
}
