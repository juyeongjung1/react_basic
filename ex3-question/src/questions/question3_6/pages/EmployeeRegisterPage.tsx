// 演習 3.6. 登録ボタンから社員一覧へ移動する
// イベントハンドラーから一覧へ戻る操作を確認する画面

/* c. 画面遷移用の関数の取得（EmployeeRegisterPage.tsx）
   React Routerから useNavigate をインポートしてください。
   関数コンポーネント内で useNavigate() を呼び出し、戻り値を画面遷移用の関数（navigate）として定数に格納してください。
 */
/* e. キャンセル用リンクの設定（EmployeeRegisterPage.tsx）
   React Routerから Link をインポートし、［キャンセル］ボタンをリンクに変更してください。
   to に '/exercise-3-6/employees' を指定し、表示文字列 'キャンセル' と既存の装飾クラスを維持してください。
 */

export default function EmployeeRegisterPage() {
  /* c. 画面遷移用の関数の取得（EmployeeRegisterPage.tsx）
     React Routerから useNavigate をインポートしてください。
     関数コンポーネント内で useNavigate() を呼び出し、戻り値を画面遷移用の関数（navigate）として定数に格納してください。
   */

  /* d. 社員一覧へ戻る関数の作成（EmployeeRegisterPage.tsx）
     社員一覧へ戻る関数（handleRegister）を引数なしで作成してください。
     関数内で画面遷移用の関数（navigate）に '/exercise-3-6/employees' を渡して呼び出してください。
     ［登録］ボタンの onClick に handleRegister を指定してください。
   */

  return (
    <main className="container mt-4">
      <h1>社員登録</h1>
      <p className="alert alert-info">この演習では、社員登録処理は行わず、画面遷移のみを確認します。</p>
      <div className="d-flex gap-2">
        <button
          /* d. 社員一覧へ戻る関数の作成（EmployeeRegisterPage.tsx）
             社員一覧へ戻る関数（handleRegister）を引数なしで作成してください。
             関数内で画面遷移用の関数（navigate）に '/exercise-3-6/employees' を渡して呼び出してください。
             ［登録］ボタンの onClick に handleRegister を指定してください。
           */
          type="button" className="btn btn-primary"
        >登録</button>
        <button
          /* e. キャンセル用リンクの設定（EmployeeRegisterPage.tsx）
             React Routerから Link をインポートし、［キャンセル］ボタンをリンクに変更してください。
             to に '/exercise-3-6/employees' を指定し、表示文字列 'キャンセル' と既存の装飾クラスを維持してください。
           */
          type="button" className="btn btn-secondary"
        >キャンセル</button>
      </div>
    </main>
  )
}
