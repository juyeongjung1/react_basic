// 演習 2.5. 在席状況に応じて案内とボタンを切り替える

// a. 在席状況の定義
// Reactから useState をインポートし、在席中かどうかを管理するstate isAtDesk を定義してください。
// 初期値は true（在席中）、更新用関数名は setIsAtDesk とします。

export default function Q2_5() {
  // a. 在席状況の定義
  // Reactから useState をインポートし、在席中かどうかを管理するstate isAtDesk を定義してください。
  // 初期値は true（在席中）、更新用関数名は setIsAtDesk とします。

  // b. 離席処理の実装
  // 引数のない markAway 関数を作成してください。
  // if文を使用し、在席中の場合に限り isAtDesk を false に更新してください。

  // c. 復席処理の実装
  // 引数のない returnToDesk 関数を作成してください。
  // isAtDesk を true に更新します。

  return (
    /* d. 在席状況の表示
     * 在席状況欄の「未設定」を置き換え、三項演算子を使って在席中は「在席中」、離席中は「離席中」と表示してください。
     * 在席中は text-success fw-bold、離席中は text-danger fw-bold が適用されるよう、文字色のクラスも切り替えてください。
     */
    /* e. 離席中の案内
     * 論理AND演算子（&&）を使用し、離席中だけ「緊急の連絡は電話でお願いします。」という案内文を <p> 要素で赤字表示してください。
     * 文字色のクラスは text-danger とします。
     */
    <main className="container mt-4">
      <h1>社員の在席状況</h1>

      <p>在席状況：未設定</p>

      <button
        /* f. ボタンのイベント設定
         * ［離席する］をクリックすると markAway、［在席に戻る］をクリックすると returnToDesk が実行されるようにしてください。
         */
        /* g. ボタンの有効・無効
         * disabled を使用し、離席中は［離席する］、在席中は［在席に戻る］を無効にしてください。
         */
        type="button"
        className="btn btn-outline-primary me-2"
      >
        離席する
      </button>
      <button
        /* f. ボタンのイベント設定
         * ［離席する］をクリックすると markAway、［在席に戻る］をクリックすると returnToDesk が実行されるようにしてください。
         */
        /* g. ボタンの有効・無効
         * disabled を使用し、離席中は［離席する］、在席中は［在席に戻る］を無効にしてください。
         */
        type="button"
        className="btn btn-outline-primary"
      >
        在席に戻る
      </button>
    </main>
  )
}
