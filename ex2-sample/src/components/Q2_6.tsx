/* 演習 2.6. 社員一覧を表で表示し、社員を選択する */

/* a. Hookの読み込み
   Reactから useState をインポートしてください。
   解説：選択中の社員名は画面操作に応じて変わるため、stateで管理します。 */
import { useState } from 'react'

export default function Q2_6() {
  /* b. 社員データの定義
     定数 employees を宣言し、次の4件の社員情報をオブジェクトの配列として定義してください。id は数値、name と department は文字列、isAtDesk は真偽値とします。
     id / name / department / isAtDesk
     101 / 田中 太郎 / 開発部 / true
     102 / 鈴木 花子 / 総務部 / false
     103 / 佐藤 健一 / 営業部 / true
     104 / 伊藤 美咲 / 開発部 / false
     解説：固定の社員情報は通常の配列として保持し、操作で変化する選択中の氏名と区別します。 */
  const employees = [
    { id: 101, name: '田中 太郎', department: '開発部', isAtDesk: true },
    { id: 102, name: '鈴木 花子', department: '総務部', isAtDesk: false },
    { id: 103, name: '佐藤 健一', department: '営業部', isAtDesk: true },
    { id: 104, name: '伊藤 美咲', department: '開発部', isAtDesk: false }
  ]

  /* c. 選択中の社員名と選択処理の定義
     selectedName を初期値「未選択」、更新用関数名 setSelectedName のstateとして定義してください。文字列型の引数 name を受け取る selectEmployee 関数を作成し、その値で selectedName を更新してください。
     解説：配列データと、ユーザーが選択した氏名のstateは別々に管理します。 */
  const [selectedName, setSelectedName] = useState('未選択')
  const selectEmployee = (name: string) => {
    setSelectedName(name)
  }

  return (
    <main className="container mt-4">
      <h1>社員一覧</h1>
      <p
        /* d. 選択中の社員名の表示
           「選択中の社員：未選択」の「未選択」を selectedName の値に置き換えてください。
           解説：stateを表示することで、選択した社員名が即座に画面に反映されます。 */
      >選択中の社員：{selectedName}</p>
      <table className="table table-bordered w-auto">
        <thead className="table-light">
          <tr>
            <th scope="col">社員番号</th>
            <th scope="col">氏名</th>
            <th scope="col">部署</th>
            <th scope="col">在席状況</th>
            <th scope="col">操作</th>
          </tr>
        </thead>
        <tbody
          /* e. 社員ごとの行の生成
             <tbody> 内の仮の1行を、employees を map() で処理して社員1件につき1行の <tr> を生成する記述に置き換えてください。1件分の変数名を employee とし、各行の key には社員番号を指定してください。
             解説：map()に渡す関数が、社員ごとに1つの行を生成します。keyには一意な社員番号を使用します。 */
          /* f. 社員情報と在席状況の表示
             各行に社員番号・氏名・部署・在席状況を表示してください。在席状況は三項演算子で「在席中」と「離席中」を切り替え、在席状況の <td> に text-success fw-bold または text-danger fw-bold を指定してください。
             解説：配列の各オブジェクトの値を参照し、真偽値に応じて行内の表示と文字色を決定します。 */
          /* g. 社員ごとの選択ボタンの設定
             各行の操作列に［選択］ボタンを配置し、クリック時に selectEmployee へその行の社員名を渡してください。ボタンには btn btn-outline-primary btn-sm を指定します。
             解説：map()で生成する各ボタンに、その時点のemployee.nameを渡すイベントハンドラーを設定します。 */
        >
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.name}</td>
              <td>{employee.department}</td>
              <td className={employee.isAtDesk ? 'text-success fw-bold' : 'text-danger fw-bold'}>
                {employee.isAtDesk ? '在席中' : '離席中'}
              </td>
              <td>
                <button
                  type="button"
                  className="btn btn-outline-primary btn-sm"
                  onClick={() => selectEmployee(employee.name)}
                >選択</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  )
}
