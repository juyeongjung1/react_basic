// 演習 2.1. 社員管理システムのトップ画面を作る

export default function Q2_1() {
  // a. 表示する値の確認
  // 定数 `systemName` に「社員管理システム」、`guideMessage` に「社員情報と勤怠状況を確認できます。」が設定されていることを確認してください。
  // 解説：表示文言を定数にまとめると、JSXから参照できる。
  const systemName = '社員管理システム'
  const guideMessage = '社員情報と勤怠状況を確認できます。'

  return (
    <main className="container mt-4">
      {/* b. システム名の表示
          `<h1>` の「未設定」を、`systemName` の値を表示するJSXの式に置き換えてください。
          解説：波括弧の中の式が評価され、見出しに表示される。 */}
      <h1>{systemName}</h1>
      {/* c. 案内文の表示
          `<p>` の「未設定」を、`guideMessage` の値を表示するJSXの式に置き換えてください。
          解説：段落でも波括弧を使って変数の文字列を埋め込む。 */}
      <p>{guideMessage}</p>
    </main>
  )
}
