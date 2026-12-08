// 演習 2.5. 在席状況に応じて案内とボタンを切り替える

// a. 在席状況の定義
// Reactから useState をインポートし、在席中かどうかを管理するstate isAtDesk を定義してください。
// 初期値は true（在席中）、更新用関数名は setIsAtDesk とします。
// 解説：真偽値の状態をReactで管理するためのHookを読み込みます。
import { useState } from 'react'

export default function Q2_5() {
  // a. 在席状況の定義
  // Reactから useState をインポートし、在席中かどうかを管理するstate isAtDesk を定義してください。
  // 初期値は true（在席中）、更新用関数名は setIsAtDesk とします。
  // 解説：初期値trueが在席中、falseが離席中を表します。
  const [isAtDesk, setIsAtDesk] = useState(true)

  // b. 離席処理の実装
  // 引数のない markAway 関数を作成してください。
  // if文を使用し、在席中の場合に限り isAtDesk を false に更新してください。
  // 解説：ifで現在の状態を調べてから離席中に更新します。
  const markAway = () => {
    if (isAtDesk) {
      setIsAtDesk(false)
    }
  }

  // c. 復席処理の実装
  // 引数のない returnToDesk 関数を作成してください。
  // isAtDesk を true に更新します。
  // 解説：復席では同じstateをtrueに戻します。
  const returnToDesk = () => {
    setIsAtDesk(true)
  }

  return (
    /* d. 在席状況の表示
     * 在席状況欄の「未設定」を置き換え、三項演算子を使って在席中は「在席中」、離席中は「離席中」と表示してください。
     * 在席中は text-success fw-bold、離席中は text-danger fw-bold が適用されるよう、文字色のクラスも切り替えてください。
     * 解説：2つの三項演算子で同じ状態から表示文言と文字色を選びます。
     */
    /* e. 離席中の案内
     * 論理AND演算子（&&）を使用し、離席中だけ「緊急の連絡は電話でお願いします。」という案内文を <p> 要素で赤字表示してください。
     * 文字色のクラスは text-danger とします。
     * 解説：論理ANDの左辺がtrueになる離席中にだけ、右辺の段落が描画されます。
     */
    <main className="container mt-4">
      <h1>社員の在席状況</h1>

      <p className={isAtDesk ? 'text-success fw-bold' : 'text-danger fw-bold'}>
        在席状況：{isAtDesk ? '在席中' : '離席中'}
      </p>

      {!isAtDesk && (
        <p className="text-danger">緊急の連絡は電話でお願いします。</p>
      )}

      <button
        /* f. ボタンのイベント設定
         * ［離席する］をクリックすると markAway、［在席に戻る］をクリックすると returnToDesk が実行されるようにしてください。
         * 解説：離席ボタンから離席処理を呼び出します。
         */
        /* g. ボタンの有効・無効
         * disabled を使用し、離席中は［離席する］、在席中は［在席に戻る］を無効にしてください。
         * 解説：離席中は同じ状態への操作を無効にします。
         */
        type="button"
        className="btn btn-outline-primary me-2"
        onClick={markAway}
        disabled={!isAtDesk}
      >
        離席する
      </button>
      <button
        /* f. ボタンのイベント設定
         * ［離席する］をクリックすると markAway、［在席に戻る］をクリックすると returnToDesk が実行されるようにしてください。
         * 解説：復席ボタンには復席処理の関数を渡します。
         */
        /* g. ボタンの有効・無効
         * disabled を使用し、離席中は［離席する］、在席中は［在席に戻る］を無効にしてください。
         * 解説：在席中は復席する操作を無効にします。
         */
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
