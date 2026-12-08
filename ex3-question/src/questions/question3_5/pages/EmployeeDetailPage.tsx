// 演習 3.5. 社員番号をURLから取得する
// URLから受け取る社員番号を表示する画面

/* c. URLパラメータの取得（EmployeeDetailPage.tsx）
   React Routerから useParams をインポートし、関数コンポーネント内で useParams() を呼び出してください。
   戻り値から分割代入で社員番号（id）を取得してください。
 */
/* e. 社員一覧へ戻るリンク（EmployeeDetailPage.tsx）
   React Routerから Link をインポートし、［社員一覧へ戻る］ボタンをリンクに変更してください。
   to に '/exercise-3-5/employees' を指定し、表示文字列 '社員一覧へ戻る' と既存の装飾クラスを維持してください。
 */

export default function EmployeeDetailPage() {
  /* c. URLパラメータの取得（EmployeeDetailPage.tsx）
     React Routerから useParams をインポートし、関数コンポーネント内で useParams() を呼び出してください。
     戻り値から分割代入で社員番号（id）を取得してください。
   */

  return (
    /* d. 社員番号の表示（EmployeeDetailPage.tsx）
       社員番号欄の仮の文字列 '未設定' を、取得した社員番号（id）の値を表示するJSXの式に置き換えてください。
     */
    <main className="container mt-4">
      <h1>社員詳細</h1>
      <p>社員番号：未設定</p>
      <p className="alert alert-info">この演習では、URLから社員番号を取得する処理を確認します。</p>
      <button
        /* e. 社員一覧へ戻るリンク（EmployeeDetailPage.tsx）
           React Routerから Link をインポートし、［社員一覧へ戻る］ボタンをリンクに変更してください。
           to に '/exercise-3-5/employees' を指定し、表示文字列 '社員一覧へ戻る' と既存の装飾クラスを維持してください。
         */
        type="button" className="btn btn-secondary"
      >社員一覧へ戻る</button>
    </main>
  )
}
