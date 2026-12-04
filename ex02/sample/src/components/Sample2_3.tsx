import { useState } from 'react'

export default function Sample2_3() {
  const [workState, setWorkState] = useState('勤務前')

  const workStart = () => {
    setWorkState('勤務中')
  }

  const workEnd = () => {
    setWorkState('勤務終了')
  }

  return (
    <main className="container mt-4">
      <h1>勤怠状況</h1>
      <p>勤怠状況：{workState}</p>

      <button type="button" className="btn btn-primary me-2" onClick={workStart}>
        勤務開始
      </button>
      <button type="button" className="btn btn-secondary" onClick={workEnd}>
        勤務終了
      </button>
    </main>
  )
}
