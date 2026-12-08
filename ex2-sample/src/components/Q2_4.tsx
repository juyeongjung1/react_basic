/* 演習 2.4. 社員の選択ボタンで社員情報を表示する */

/* a. Hookの読み込み
   Reactから useState をインポートしてください。
   解説: stateを管理するHookを読み込みます。
 */
import { useState } from 'react'

export default function Q2_4() {
  /* b. 選択中の社員情報の定義
     次の2つのstateを定義してください。
     state名（意味） / 更新用関数名 / 初期値
     selectedName（選択中の氏名） / setSelectedName / '未選択'
     selectedDepartment（選択中の部署） / setSelectedDepartment / '未設定'
     解説: 氏名と部署の2つの表示値をstateとして保持します。
   */
  const [selectedName, setSelectedName] = useState('未選択')
  const [selectedDepartment, setSelectedDepartment] = useState('未設定')

  /* c. 選択用の関数の作成
     選択した社員の氏名と部署をstateに反映する関数（selectEmployee）を作成してください。
     氏名（name）と部署（department）を、この順に文字列型の引数として受け取ってください。
     氏名（name）で選択中の氏名（selectedName）を、部署（department）で選択中の部署（selectedDepartment）を更新してください。
     解説: 共通の関数に2つの引数を渡すことで、選択した社員に応じて表示を更新できます。
   */
  const selectEmployee = (name: string, department: string) => {
    setSelectedName(name)
    setSelectedDepartment(department)
  }

  /* d. 選択解除用の関数の作成
     社員の選択を解除する関数（clearSelection）を引数なしで作成してください。
     選択中の氏名（selectedName）を '未選択'、選択中の部署（selectedDepartment）を '未設定' に戻してください。
     解説: 解除する場合には引数は不要です。更新用関数で初期値を再設定します。
   */
  const clearSelection = () => {
    setSelectedName('未選択')
    setSelectedDepartment('未設定')
  }

  return (
    <main className="container mt-4">
      <h1>社員の選択</h1>
      <p
        /* e. 選択中の社員情報の表示
           選択中の社員名の仮の文字列 '未選択' を、選択中の氏名（selectedName）の値を表示するJSXの式に置き換えてください。
           部署欄の仮の文字列 '未設定' も、選択中の部署（selectedDepartment）の値を表示するJSXの式に置き換えてください。
           解説: JSXでstateを参照するため、社員の選択と解除が画面へ反映されます。
         */
      >選択中の社員：{selectedName}</p>
      <p>部署：{selectedDepartment}</p>

      <table className="table table-bordered w-auto">
        <thead className="table-light">
          <tr>
            <th scope="col">社員番号</th>
            <th scope="col">氏名</th>
            <th scope="col">部署</th>
            <th scope="col">操作</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>101</td>
            <td>田中 太郎</td>
            <td>開発部</td>
            <td>
              <button
                /* f. 各社員の選択ボタンの設定
                   各行の［選択］ボタンの onClick に、クリック時に selectEmployee を実行するアロー関数を指定してください。
                   引数は氏名（name）、部署（department）の順に、次の値を渡してください。
                   - 田中 太郎の行: '田中 太郎', '開発部'
                   - 鈴木 花子の行: '鈴木 花子', '総務部'
                   解説: 引数付きの関数はアロー関数を渡すとクリック時に実行できます。表示時に関数を呼び出さないようにします。
                 */
                type="button"
                className="btn btn-outline-primary btn-sm"
                aria-label="田中 太郎を選択"
                onClick={() => selectEmployee('田中 太郎', '開発部')}
              >選択</button>
            </td>
          </tr>
          <tr>
            <td>102</td>
            <td>鈴木 花子</td>
            <td>総務部</td>
            <td>
              <button
                /* f. 各社員の選択ボタンの設定
                   各行の［選択］ボタンの onClick に、クリック時に selectEmployee を実行するアロー関数を指定してください。
                   引数は氏名（name）、部署（department）の順に、次の値を渡してください。
                   - 田中 太郎の行: '田中 太郎', '開発部'
                   - 鈴木 花子の行: '鈴木 花子', '総務部'
                   解説: 引数付きの関数はアロー関数を渡すとクリック時に実行できます。表示時に関数を呼び出さないようにします。
                 */
                type="button"
                className="btn btn-outline-primary btn-sm"
                aria-label="鈴木 花子を選択"
                onClick={() => selectEmployee('鈴木 花子', '総務部')}
              >選択</button>
            </td>
          </tr>
        </tbody>
      </table>
      <button
        /* g. 選択解除ボタンの設定
           ［選択を解除］をクリックすると clearSelection が実行されるよう、onClick に関数を指定してください。
           解説: 引数が不要な場合は関数そのものをonClickに指定できます。
         */
        type="button"
        className="btn btn-secondary"
        onClick={clearSelection}
      >選択を解除</button>
    </main>
  )
}
