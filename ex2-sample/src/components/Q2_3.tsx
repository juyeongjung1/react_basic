// 演習 2.3. 出勤・退勤に応じて勤怠状況を更新する

// a. 使用するHookの確認
// `useState` が `react` からインポートされていることを確認してください。
// 解説：ReactからHookを読み込むと、コンポーネントで状態を保持できる。
import { useState } from 'react'

export default function Q2_3() {
  // b. 勤怠状況の定義
  // 仮の宣言を `useState` に置き換え、`workState` の初期値を「未出勤」としてください。更新用関数名は `setWorkState` とします。
  // 解説：useStateで現在の状態と更新用の関数を受け取る。初期表示は「未出勤」。
  const [workState, setWorkState] = useState('未出勤')

  const workStart = () => {
    // c. 出勤処理
    // `workStart` で勤怠状況を「出勤中」に更新してください。
    // 解説：更新用関数で次のstateを指定すると、Reactが再レンダリングする。
    setWorkState('出勤中')
  }

  const workEnd = () => {
    // d. 退勤処理
    // `workEnd` で勤怠状況を「退勤済み」に更新してください。
    // 解説：退勤時も同じ更新用関数で状態を切り替える。
    setWorkState('退勤済み')
  }

  return (
    <main className="container mt-4">
      <h1>勤怠状況</h1>
      {/* e. 現在の状況の表示
          勤怠状況欄の「未設定」を、`workState` の値に置き換えてください。
          解説：現在のstateを参照するため、更新後の勤怠状況が表示される。 */}
      <p>勤怠状況：{workState}</p>

      <button type="button" className="btn btn-primary me-2" onClick={workStart}>
        出勤する
      </button>
      <button type="button" className="btn btn-secondary" onClick={workEnd}>
        退勤する
      </button>
    </main>
  )
}
