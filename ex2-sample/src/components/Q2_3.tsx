// 演習 2.3. 出勤・退勤に応じて勤怠状況を更新する

// a. Hookの読み込み
// Reactから useState をインポートしてください。
// 解説：useStateをReactから名前付きで読み込みます。
import { useState } from 'react'

export default function Q2_3() {
  // b. 勤怠状況の定義
  // useState を使い、勤怠状況を管理する workState を定義してください。
  // 初期値は「未出勤」、更新用関数名は setWorkState とします。
  // 解説：useStateは初期表示の値と、状態を更新する関数を組にして返します。
  const [workState, setWorkState] = useState('未出勤')

  const workStart = () => {
    // c. 出勤処理
    // workStart 関数内で、勤怠状況を「出勤中」に更新してください。
    // 解説：更新用関数に「出勤中」を渡すと、次の描画に反映されます。
    setWorkState('出勤中')
  }

  const workEnd = () => {
    // d. 退勤処理
    // workEnd 関数内で、勤怠状況を「退勤済み」に更新してください。
    // 解説：更新用関数に「退勤済み」を渡すと、次の描画に反映されます。
    setWorkState('退勤済み')
  }

  return (
    /* e. 現在の状況の表示
     * 勤怠状況欄の「未設定」を、workState の値に置き換えてください。
     * 解説：状態を参照している段落は、出勤・退勤の操作に合わせて更新されます。
     */
    <main className="container mt-4">
      <h1>勤怠状況</h1>
      <p>勤怠状況：{workState}</p>

      <button
        /* f. ボタンと関数の対応の確認
         * ［出勤する］を押すと workStart、［退勤する］を押すと workEnd が実行されるように用意されています。
         * 各ボタンに指定されている関数名を確認してください。
         * ボタンのイベントの詳しい記述方法は次の節で学習するため、変更する必要はありません。
         * 解説：2つのボタンには、その操作に対応する関数があらかじめ指定されています。
         */
        type="button" className="btn btn-primary me-2" onClick={workStart}
      >
        出勤する
      </button>
      <button type="button" className="btn btn-secondary" onClick={workEnd}>
        退勤する
      </button>
    </main>
  )
}
