/* 演習 4.3. 取得した社員情報を一覧表示する */

/* a. 型定義とインポートの確認（Q4_3.tsx）
    ファイルの先頭で useState と axios が読み込まれていること、社員1名分のデータの型（Employee）が定義されていることを確認してください。型の各プロパティは、APIから取得する社員情報に対応しています。
    詳細は、演習ガイドの演習4.3（手順 a）の型の定義表を参照してください。
    解説: EmployeeはAPIが返す社員1名分の形を表す型です。
 */
import { useState } from 'react'
import axios from 'axios'

type Employee = {
  id: number
  name: string
  department: string
  isAtDesk: boolean
}

export default function Q4_3() {
  /* b. 社員データを管理するstateの定義（Q4_3.tsx）
      コメント b の直後の空欄に、useState を使って、APIから取得した社員データの配列（employees）を管理するstateを定義してください。useState の型引数に配列の型を指定してください。
      詳細は、演習ガイドの演習4.3（手順 b）のstateの定義表を参照してください。
      解説: 空配列を初期値にする場合は、格納する要素の型を明示します。
   */
  const [employees, setEmployees] = useState<Employee[]>([])

  /* c. 社員データを取得してstateを更新する関数（handleGetEmployees）の作成（Q4_3.tsx）
      コメント c の直後に、引数のない非同期関数（handleGetEmployees）を作成してください。
      1. axios.get() の型引数に社員データの配列の型（Employee[]）、第1引数にURLのパス '/api/employees' を指定し、GETリクエストを送信してください。await で受け取ったレスポンスを定数 response に格納してください。
      2. レスポンスに含まれる社員データ（response.data）を更新用関数（setEmployees）に渡してください。
      解説: 取得した配列でstateを更新すると、一覧のレンダリングに新しいデータが使用されます。
   */
  async function handleGetEmployees() {
    const response = await axios.get<Employee[]>('/api/employees')
    setEmployees(response.data)
  }

  return (
    <main className="container mt-4">
      <h1>社員一覧</h1>
      {/* d. ボタンのイベント設定（Q4_3.tsx）
          ［社員一覧を取得］ボタンの開始タグを閉じる > より前に onClick を追加し、クリック時に社員データを取得する関数（handleGetEmployees）が実行されるようにしてください。
          解説: ボタン操作を非同期関数の実行につなげます。
       */}
      <button type="button" className="btn btn-primary mb-3" onClick={handleGetEmployees}>
        社員一覧を取得
      </button>
      {/* e. 取得件数の表示（Q4_3.tsx）
          取得件数を表示する <p> の開始タグを閉じる > と </p> の間にある仮の文字列 '未設定' を、社員データの配列（employees）の要素数（employees.length）を表示するJSXの式と単位「件」に置き換えてください。
          解説: stateの配列から件数を求めるので、件数専用のstateを追加する必要はありません。
       */}
      <p>取得件数：{employees.length}件</p>
      <table className="table table-bordered w-auto">
        <thead className="table-light">
          <tr>
            <th scope="col">社員番号</th>
            <th scope="col">氏名</th>
            <th scope="col">部署</th>
            <th scope="col">在席状況</th>
          </tr>
        </thead>
        {/* f. APIから取得した社員データの一覧表示（Q4_3.tsx）
            employees.map() が参照する社員データは、どこから来るのでしょうか。
            employees は、APIから取得した社員データの配列を保持するstate変数です。
            手順 b で指定した初期値は空配列（[]）です。手順 c で、APIから受け取った社員データの配列（response.data）を、useState が返す更新用関数（setEmployees）に渡します。次のレンダリングでは、employees の値がその配列に置き換わります。
            <tbody> の直後にあるコメントの開始行と、</tbody> の直前にある終了行の2行だけを削除し、employees.map() を有効にしてください。
            map() は配列の各要素を社員1名分の情報（employee）として受け取り、社員番号（employee.id）、氏名（employee.name）、部署（employee.department）、在席状況（employee.isAtDesk）を1行ずつ表示します。各行の key は社員番号（employee.id）です。
            ［社員一覧を取得］を2回クリックしても同じ社員の行が増えない理由を、setEmployees の働きに着目して説明してください。
            解説: setEmployees(response.data) で配列全体を置き換えるため、同じ4件を再取得しても表示は4件です。件数と一覧の行は同じ employees を参照します。
         */}
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.name}</td>
              <td>{employee.department}</td>
              <td className={employee.isAtDesk ? 'text-success fw-bold' : 'text-danger fw-bold'}>
                {employee.isAtDesk ? '在席中' : '離席中'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  )
}
