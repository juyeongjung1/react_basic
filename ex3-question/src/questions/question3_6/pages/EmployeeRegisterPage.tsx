// 演習 3.6. 登録ボタンから社員一覧へ移動する
// イベントハンドラーから一覧へ戻る操作を確認する画面

// c. 画面遷移用の関数の取得（EmployeeRegisterPage.tsx）
// React Routerから useNavigate をインポートし、関数コンポーネント内で呼び出してください。
// 戻り値は変数 navigate に格納します。
// e. キャンセル用リンクの設定（EmployeeRegisterPage.tsx）
// React Routerから Link をインポートし、［キャンセル］を /exercise-3-6/employees へ移動するリンクに変更してください。
// 既存の装飾クラスを維持します。

export default function EmployeeRegisterPage() {
  // c. 画面遷移用の関数の取得（EmployeeRegisterPage.tsx）
  // React Routerから useNavigate をインポートし、関数コンポーネント内で呼び出してください。
  // 戻り値は変数 navigate に格納します。

  // d. 登録処理の関数の作成（EmployeeRegisterPage.tsx）
  // 引数のない handleRegister 関数を作成してください。
  // navigate を使用して /exercise-3-6/employees へ移動します。
  // ［登録］ボタンがクリックされたときにこの関数を実行するようにしてください。

  return (
    <main className="container mt-4">
      <h1>社員登録</h1>
      <p className="alert alert-info">この演習では、社員登録処理は行わず、画面遷移のみを確認します。</p>
      <div className="d-flex gap-2">
        <button
          /* d. 登録処理の関数の作成（EmployeeRegisterPage.tsx）
           * 引数のない handleRegister 関数を作成してください。
           * navigate を使用して /exercise-3-6/employees へ移動します。
           * ［登録］ボタンがクリックされたときにこの関数を実行するようにしてください。
           */
          type="button" className="btn btn-primary"
        >登録</button>
        <button
          /* e. キャンセル用リンクの設定（EmployeeRegisterPage.tsx）
           * React Routerから Link をインポートし、［キャンセル］を /exercise-3-6/employees へ移動するリンクに変更してください。
           * 既存の装飾クラスを維持します。
           */
          type="button" className="btn btn-secondary"
        >キャンセル</button>
      </div>
    </main>
  )
}
