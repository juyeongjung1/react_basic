/* 演習 2.5. 在席状況に応じて表示と操作を切り替える */

/* a. Hookの読み込み
   Reactから useState をインポートしてください。
   解説：在席状況と離席回数をstateで管理するために読み込みます。 */
import { useState } from 'react'

export default function Q2_5() {
  /* b. 在席状況と離席回数の定義
     次の2つのstateを定義してください。
     state名 / 更新用関数名 / 初期値
     isAtDesk / setIsAtDesk / true（在席中）
     awayCount / setAwayCount / 0
     解説：真偽値のstateで在席状況を、数値のstateで離席回数を保持します。 */
  const [isAtDesk, setIsAtDesk] = useState(true)
  const [awayCount, setAwayCount] = useState(0)

  /* c. 離席処理の作成
     引数のない markAway 関数を作成してください。if文を使用して、在席中の場合に限り isAtDesk を false に更新し、awayCount を1増やしてください。
     解説：在席中だけ状態と回数を変更するため、同じ離席状態で回数が増えることを防げます。 */
  const markAway = () => {
    if (isAtDesk) {
      setIsAtDesk(false)
      setAwayCount(awayCount + 1)
    }
  }

  /* d. 復席処理の作成
     引数のない returnToDesk 関数を作成し、isAtDesk を true に更新してください。離席回数は変更しません。
     解説：復席時に変更するのは在席状況だけで、累積回数は保持します。 */
  const returnToDesk = () => {
    setIsAtDesk(true)
  }

  return (
    <main
      /* g. 離席中の案内の表示
         離席回数欄と操作ボタンの間に、論理AND演算子（&&）を使用して離席中だけ「緊急の連絡は電話でお願いします。」を <p> 要素で表示してください。文字色には text-danger を指定してください。
         解説：左側の条件がtrueのときだけ、右側のJSXが表示されます。 */
      className="container mt-4"
    >
      <h1>社員の在席状況</h1>
      <p
        /* e. 在席状況の表示
           三項演算子を使用し、在席中は「在席中」、離席中は「離席中」と表示してください。出力する <p> の className も三項演算子で text-success fw-bold（在席中）、text-danger fw-bold（離席中）に切り替えてください。
           解説：同じ真偽値をもとに、文字列と文字色の両方を決定します。 */
        className={isAtDesk ? 'text-success fw-bold' : 'text-danger fw-bold'}
      >在席状況：{isAtDesk ? '在席中' : '離席中'}</p>
      <p
        /* f. 離席回数の表示
           「本日の離席回数：未設定」の「未設定」を、awayCount の値と単位「回」が表示されるように置き換えてください。
           解説：数値stateをJSXに表示すると離席操作のたびに更新されます。 */
      >本日の離席回数：{awayCount}回</p>

      {!isAtDesk && (
        <p className="text-danger">緊急の連絡は電話でお願いします。</p>
      )}

      <button
        /* h. ボタンのイベント設定
           ［離席する］の onClick に markAway、［在席に戻る］の onClick に returnToDesk を指定してください。
           解説：関数そのものを渡すことでクリック時に実行します。 */
        /* i. ボタンの有効・無効の切り替え
           disabled 属性を使用し、離席中は［離席する］、在席中は［在席に戻る］を無効にしてください。
           解説：ボタンの有効・無効は表示時にstateから決定します。関数内のif文による処理の制御とは役割が異なります。 */
        type="button"
        className="btn btn-outline-primary me-2"
        onClick={markAway}
        disabled={!isAtDesk}
      >離席する</button>
      <button
        /* h. ボタンのイベント設定
           ［離席する］の onClick に markAway、［在席に戻る］の onClick に returnToDesk を指定してください。
           解説：関数そのものを渡すことでクリック時に実行します。 */
        /* i. ボタンの有効・無効の切り替え
           disabled 属性を使用し、離席中は［離席する］、在席中は［在席に戻る］を無効にしてください。
           解説：ボタンの有効・無効は表示時にstateから決定します。関数内のif文による処理の制御とは役割が異なります。 */
        type="button"
        className="btn btn-outline-primary"
        onClick={returnToDesk}
        disabled={isAtDesk}
      >在席に戻る</button>
    </main>
  )
}
