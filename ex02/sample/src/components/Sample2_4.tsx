import { useState } from 'react'

export default function Sample2_4() {
  const [pickup, setPickup] = useState('未選択')

  const choosePickup = (method: string) => {
    setPickup(method)
  }

  const clearPickup = () => {
    setPickup('未選択')
  }

  return (
    <main className="container mt-4">
      <h1>受取方法の選択</h1>
      <p>受取方法：{pickup}</p>

      <button
        type="button"
        className="btn btn-outline-primary me-2"
        onClick={() => choosePickup('窓口受取')}
      >
        窓口で受け取る
      </button>

      <button
        type="button"
        className="btn btn-outline-primary me-2"
        onClick={() => choosePickup('ロッカー受取')}
      >
        ロッカーで受け取る
      </button>

      <button
        type="button"
        className="btn btn-secondary"
        onClick={clearPickup}
      >
        選択を解除
      </button>
    </main>
  )
}
