/* 演習 2.1. 社員管理システムのトップ画面を作る */

export default function Q2_1() {
  /* a. 表示する値の定義
     システム名（systemName）の定数を文字列 '社員管理システム'、案内文（guideMessage）の定数を文字列 '社員情報と勤怠状況を確認できます。' で初期化してください。
     systemName = '社員管理システム'  // システム名
     guideMessage = '社員情報と勤怠状況を確認できます。'  // 案内文
     解説: 表示する文言を定数にまとめると、見出しと案内文からそれぞれ参照できます。
   */
  const systemName = '社員管理システム'
  const guideMessage = '社員情報と勤怠状況を確認できます。'

  return (
    /* b. システム名の表示
       <main> の中に <h1> 要素を作成し、システム名（systemName）の値をJSXの式で表示してください。
       解説: JSXの波括弧の中では、変数を式として評価します。
     */
    /* c. 案内文の表示
       <h1> の下に <p> 要素を作成し、案内文（guideMessage）の値をJSXの式で表示してください。
       解説: 段落の中でも波括弧で定数の文字列を表示できます。
     */
    <main className="container mt-4">
      <h1>{systemName}</h1>
      <p>{guideMessage}</p>
    </main>
  )
}
