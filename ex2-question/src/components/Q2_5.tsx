/* 演習 2.5. 在席状況に応じて表示と操作を切り替える */

/* a. Hookの読み込み
   Reactから useState をインポートしてください。 */

export default function Q2_5() {
  /* b. 在席状況と離席回数の定義
     次の2つのstateを定義してください。
     state名 / 更新用関数名 / 初期値
     isAtDesk / setIsAtDesk / true（在席中）
     awayCount / setAwayCount / 0 */

  /* c. 離席処理の作成
     引数のない markAway 関数を作成してください。if文を使用して、在席中の場合に限り isAtDesk を false に更新し、awayCount を1増やしてください。 */

  /* d. 復席処理の作成
     引数のない returnToDesk 関数を作成し、isAtDesk を true に更新してください。離席回数は変更しません。 */

  return (
    <main
      /* g. 離席中の案内の表示
         離席回数欄と操作ボタンの間に、論理AND演算子（&&）を使用して離席中だけ「緊急の連絡は電話でお願いします。」を <p> 要素で表示してください。文字色には text-danger を指定してください。 */
      className="container mt-4"
    >
      <h1>社員の在席状況</h1>
      <p
        /* e. 在席状況の表示
           三項演算子を使用し、在席中は「在席中」、離席中は「離席中」と表示してください。出力する <p> の className も三項演算子で text-success fw-bold（在席中）、text-danger fw-bold（離席中）に切り替えてください。 */

      >在席状況：未設定</p>
      <p
        /* f. 離席回数の表示
           「本日の離席回数：未設定」の「未設定」を、awayCount の値と単位「回」が表示されるように置き換えてください。 */
      >本日の離席回数：未設定</p>


      <button
        /* h. ボタンのイベント設定
           ［離席する］の onClick に markAway、［在席に戻る］の onClick に returnToDesk を指定してください。 */
        /* i. ボタンの有効・無効の切り替え
           disabled 属性を使用し、離席中は［離席する］、在席中は［在席に戻る］を無効にしてください。 */
        type="button"
        className="btn btn-outline-primary me-2"


      >離席する</button>
      <button
        /* h. ボタンのイベント設定
           ［離席する］の onClick に markAway、［在席に戻る］の onClick に returnToDesk を指定してください。 */
        /* i. ボタンの有効・無効の切り替え
           disabled 属性を使用し、離席中は［離席する］、在席中は［在席に戻る］を無効にしてください。 */
        type="button"
        className="btn btn-outline-primary"


      >在席に戻る</button>
    </main>
  )
}
