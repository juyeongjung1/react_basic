/* 演習 2.5. 在席状況に応じて表示と操作を切り替える */

/* a. Hookの読み込み
   Reactから useState をインポートしてください。
 */

export default function Q2_5() {
  /* b. 在席状況と離席回数の定義
     次の2つのstateを定義してください。
     state名（意味） / 更新用関数名 / 初期値
     isAtDesk（在席状況（true: 在席中、false: 離席中）） / setIsAtDesk / true
     awayCount（本日の離席回数） / setAwayCount / 0
   */

  /* c. 離席中に切り替えて離席回数を増やす関数（markAway）の作成
     引数なしの関数を作成してください。
     if文で在席状況（isAtDesk）を判定し、true（在席中）の場合だけ、同じif文の中で次の2つを行ってください。
     1. 在席状況の更新用関数（setIsAtDesk）に false を渡してください。
     2. 離席回数の更新用関数（setAwayCount）に、本日の離席回数（awayCount）に1を足した値を渡してください。
   */

  /* d. 在席中に戻す関数（returnToDesk）の作成
     引数なしの関数を作成し、在席状況の更新用関数（setIsAtDesk）に true を渡してください。
     本日の離席回数（awayCount）はそれまでの回数を保持してください。
   */

  return (
    <main
      /* g. 離席中の案内の表示
         離席回数欄の <p> 要素の直後、操作ボタンの前に、論理AND演算子（&&）を使用して、在席状況（isAtDesk）が false の場合だけ表示する <p> 要素を追加してください。
         表示する文字列は '緊急の連絡は電話でお願いします。'、className は 'text-danger' とします。
       */
      className="container mt-4"
    >
      <h1>社員の在席状況</h1>
      <p
        /* e. 在席状況の表示と文字色の設定
           在席状況を表示する <p> 要素で、在席状況（isAtDesk）を条件にした三項演算子を使用し、次の2つを切り替えてください。
           1. 仮の文字列 '未設定' を、true の場合は '在席中'、false の場合は '離席中' と表示するJSXの式に置き換えてください。
           2. className の値を、true の場合は 'text-success fw-bold'、false の場合は 'text-danger fw-bold' にしてください。
         */

      >在席状況：未設定</p>
      <p
        /* f. 離席回数の表示
           本日の離席回数の仮の文字列 '未設定' を、離席回数（awayCount）の値を表示するJSXの式に置き換え、その後ろに単位 '回' を表示してください。
         */
      >本日の離席回数：未設定</p>


      <button
        /* h. ボタンから呼び出す関数の設定
           各ボタンの onClick に、クリック時に実行する関数を指定してください。
           1. ［離席する］には、離席中に切り替えて離席回数を増やす関数（markAway）を指定してください。
           2. ［在席に戻る］には、在席中に戻す関数（returnToDesk）を指定してください。
         */
        /* i. ボタンの有効・無効の切り替え
           在席状況（isAtDesk）の値を使い、disabled 属性に真偽値を指定してください。
           ［離席する］は false（離席中）のとき、［在席に戻る］は true（在席中）のときに無効になるようにしてください。
         */
        type="button"
        className="btn btn-outline-primary me-2"


      >離席する</button>
      <button
        /* h. ボタンから呼び出す関数の設定
           各ボタンの onClick に、クリック時に実行する関数を指定してください。
           1. ［離席する］には、離席中に切り替えて離席回数を増やす関数（markAway）を指定してください。
           2. ［在席に戻る］には、在席中に戻す関数（returnToDesk）を指定してください。
         */
        /* i. ボタンの有効・無効の切り替え
           在席状況（isAtDesk）の値を使い、disabled 属性に真偽値を指定してください。
           ［離席する］は false（離席中）のとき、［在席に戻る］は true（在席中）のときに無効になるようにしてください。
         */
        type="button"
        className="btn btn-outline-primary"


      >在席に戻る</button>
    </main>
  )
}
