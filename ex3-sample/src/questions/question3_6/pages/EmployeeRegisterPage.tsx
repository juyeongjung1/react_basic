// 演習 3.6. 登録ボタンから社員一覧へ移動する
// 仮の登録結果を知らせ、一覧へ戻る操作を確認する画面

/* c. useNavigateのインポート（EmployeeRegisterPage.tsx）
   既存の 'react-router' のインポート文に、
   イベント処理から画面を移動するためのフック（useNavigate）を
   名前付きインポートとして追加してください。
   解説: useNavigateでイベント処理からURLを変更できます。
 */
import { Link, useNavigate } from 'react-router'

export default function EmployeeRegisterPage() {
  /* d. 画面遷移用の関数の取得（EmployeeRegisterPage.tsx）
     関数コンポーネント内で useNavigate() を呼び出し、
     戻り値を画面遷移用の関数（navigate）として
     定数に格納してください。
     解説: Hookはコンポーネントの先頭で呼び出し、
           取得した移動用の関数を後で使用します。
   */
  const navigate = useNavigate()

  const handleRegister = () => {
    alert('(仮)登録処理が行われました')
    /* e. アラートを閉じた後の画面遷移（EmployeeRegisterPage.tsx）
       登録ボタンの処理を行う関数（handleRegister）で、既存の alert() に続けて、
       画面遷移用の関数（navigate）を呼び出してください。
       引数に '/exercise-3-6/employees' を指定してください。
       解説: alert() はアラートを閉じるまで後続の処理を待つため、
             ［OK］を押してから navigate() が実行されます。
     */
    navigate('/exercise-3-6/employees')
  }

  return (
    <main className="container mt-4">
      <h1>社員登録</h1>
      <p className="alert alert-info">［登録］を押すと、仮の登録結果を知らせるアラートが表示されます。</p>
      <div className="d-flex gap-2">
        {/* f. 登録ボタンのイベント設定の確認（EmployeeRegisterPage.tsx）
            ［登録］ボタンの onClick に、
            登録ボタンの処理を行う関数（handleRegister）が
            指定されていることを確認してください。
            解説: onClick に渡した関数は［登録］を押したときに呼び出されます。
        */}
        <button type="button" className="btn btn-primary" onClick={handleRegister}>登録</button>
        {/* g. キャンセル用リンクの確認（EmployeeRegisterPage.tsx）
            登録を取り消して一覧に戻れるよう、
            ［キャンセル］を Link で用意してあります。
            to に '/exercise-3-6/employees' が
            指定されていることを確認してください。
            解説: キャンセルではイベントハンドラーを経由せず、
                  リンクをたどって一覧に戻ります。
        */}
        <Link className="btn btn-secondary" to="/exercise-3-6/employees">キャンセル</Link>
      </div>
    </main>
  )
}
