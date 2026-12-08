/* 演習 2.5. 在席状況に応じて表示と操作を切り替える */

/* a. Hookの読み込み
   Reactから useState をインポートしてください。
   解説: 在席状況と離席回数をstateで管理するために読み込みます。
 */
import { useState } from 'react'

export default function Q2_5() {
  /* b. 在席状況と離席回数の定義
     次の2つのstateを定義してください。
     state名（意味） / 更新用関数名 / 初期値
     isAtDesk（在席状況（true: 在席中、false: 離席中）） / setIsAtDesk / true
     awayCount（本日の離席回数） / setAwayCount / 0
     解説: 真偽値のstateで在席状況を、数値のstateで離席回数を保持します。
   */
  const [isAtDesk, setIsAtDesk] = useState(true)
  const [awayCount, setAwayCount] = useState(0)

  /* c. 離席処理の作成
     在席中の社員を離席中に切り替え、離席回数を増やす関数（markAway）を引数なしで作成してください。
     if文で在席状況（isAtDesk）が true かどうかを判定し、在席中の場合だけ false に更新してください。
     同じif文の中で離席回数（awayCount）を1増やしてください。
     解説: 在席中だけ状態と回数を変更するため、同じ離席状態で回数が増えることを防げます。
   */
  const markAway = () => {
    if (isAtDesk) {
      setIsAtDesk(false)
      setAwayCount(awayCount + 1)
    }
  }

  /* d. 復席処理の作成
     社員を在席中に戻す関数（returnToDesk）を引数なしで作成してください。
     在席状況（isAtDesk）を true に更新し、離席回数（awayCount）を維持してください。
     解説: 復席時に変更するのは在席状況だけで、累積回数は保持します。
   */
  const returnToDesk = () => {
    setIsAtDesk(true)
  }

  return (
    <main
      /* g. 離席中の案内の表示
         離席回数欄の <p> 要素の直後、操作ボタンの前に、論理AND演算子（&&）を使用して、在席状況（isAtDesk）が false の場合だけ表示する <p> 要素を追加してください。
         表示する文字列は '緊急の連絡は電話でお願いします。'、className は 'text-danger' とします。
         解説: 左側の条件がtrueのときだけ、右側のJSXが表示されます。
       */
      className="container mt-4"
    >
      <h1>社員の在席状況</h1>
      <p
        /* e. 在席状況の表示と文字色の設定
           在席状況を表示する <p> 要素で、在席状況（isAtDesk）を条件にした三項演算子を使用し、次の2つを切り替えてください。
           1. 仮の文字列 '未設定' を、true の場合は '在席中'、false の場合は '離席中' と表示するJSXの式に置き換えてください。
           2. className の値を、true の場合は 'text-success fw-bold'、false の場合は 'text-danger fw-bold' にしてください。
           解説: 同じ真偽値をもとに、文字列と文字色の両方を決定します。
         */
        className={isAtDesk ? 'text-success fw-bold' : 'text-danger fw-bold'}
      >在席状況：{isAtDesk ? '在席中' : '離席中'}</p>
      <p
        /* f. 離席回数の表示
           本日の離席回数の仮の文字列 '未設定' を、離席回数（awayCount）の値を表示するJSXの式に置き換え、その後ろに単位 '回' を表示してください。
           解説: 数値stateをJSXに表示すると離席操作のたびに更新されます。
         */
      >本日の離席回数：{awayCount}回</p>

      {!isAtDesk && (
        <p className="text-danger">緊急の連絡は電話でお願いします。</p>
      )}

      <button
        /* h. ボタンのイベント設定
           ［離席する］の onClick に markAway、［在席に戻る］の onClick に returnToDesk を指定してください。
           解説: 関数そのものを渡すことでクリック時に実行します。
         */
        /* i. ボタンの有効・無効の切り替え
           在席状況（isAtDesk）の値を使い、disabled 属性に真偽値を指定してください。
           ［離席する］は false（離席中）のとき、［在席に戻る］は true（在席中）のときに無効になるようにしてください。
           解説: ボタンの有効・無効は表示時にstateから決定します。関数内のif文による処理の制御とは役割が異なります。
         */
        type="button"
        className="btn btn-outline-primary me-2"
        onClick={markAway}
        disabled={!isAtDesk}
      >離席する</button>
      <button
        /* h. ボタンのイベント設定
           ［離席する］の onClick に markAway、［在席に戻る］の onClick に returnToDesk を指定してください。
           解説: 関数そのものを渡すことでクリック時に実行します。
         */
        /* i. ボタンの有効・無効の切り替え
           在席状況（isAtDesk）の値を使い、disabled 属性に真偽値を指定してください。
           ［離席する］は false（離席中）のとき、［在席に戻る］は true（在席中）のときに無効になるようにしてください。
           解説: ボタンの有効・無効は表示時にstateから決定します。関数内のif文による処理の制御とは役割が異なります。
         */
        type="button"
        className="btn btn-outline-primary"
        onClick={returnToDesk}
        disabled={isAtDesk}
      >在席に戻る</button>
    </main>
  )
}
