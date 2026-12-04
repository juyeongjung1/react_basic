// 演習 2.1. 社員管理システムのトップ画面を作る

export default function Q2_1() {
  // a. 表示する値の確認
  // 定数 `systemName` に「社員管理システム」、`guideMessage` に「社員情報と勤怠状況を確認できます。」が設定されていることを確認してください。
  const systemName = '社員管理システム'
  const guideMessage = '社員情報と勤怠状況を確認できます。'

  return (
    <main className="container mt-4">
      {/* b. システム名の表示
          `<h1>` の「未設定」を、`systemName` の値を表示するJSXの式に置き換えてください。 */}
      <h1>未設定</h1>
      {/* c. 案内文の表示
          `<p>` の「未設定」を、`guideMessage` の値を表示するJSXの式に置き換えてください。 */}
      <p>未設定</p>
    </main>
  )
}
