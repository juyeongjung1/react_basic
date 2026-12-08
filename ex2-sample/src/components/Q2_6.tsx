/* 演習 2.6. 社員一覧を表で表示し、社員を選択する */

/* a. Hookの読み込み
   Reactから useState をインポートしてください。
   解説: 選択中の社員名は画面操作に応じて変わるため、stateで管理します。
 */
import { useState } from 'react'

export default function Q2_6() {
  /* b. 社員データの定義
     定数 employees を宣言し、次のプロパティを持つ4件の社員情報をオブジェクトの配列として定義してください。
     プロパティ名（意味） / 型
     id（社員番号） / number
     name（氏名） / string
     department（部署） / string
     isAtDesk（在席中かどうか（true: 在席中、false: 離席中）） / boolean
     社員番号（id）, 氏名（name）, 部署（department）, 在席状況（isAtDesk）
     101, '田中 太郎', '開発部', true
     102, '鈴木 花子', '総務部', false
     103, '佐藤 健一', '営業部', true
     104, '伊藤 美咲', '開発部', false
     解説: 固定の社員情報は通常の配列として保持し、操作で変化する選択中の氏名と区別します。
   */
  const employees = [
    { id: 101, name: '田中 太郎', department: '開発部', isAtDesk: true },
    { id: 102, name: '鈴木 花子', department: '総務部', isAtDesk: false },
    { id: 103, name: '佐藤 健一', department: '営業部', isAtDesk: true },
    { id: 104, name: '伊藤 美咲', department: '開発部', isAtDesk: false }
  ]

  /* c. 選択中の社員名と選択処理の定義
     選択中の氏名（selectedName）をstateとして定義してください。
     初期値は '未選択'、更新用関数名は setSelectedName とします。
     選択した社員の氏名をstateに反映する関数（selectEmployee）を作成してください。
     氏名（name）を文字列型の引数として受け取り、その値で選択中の氏名（selectedName）を更新してください。
     解説: 配列データと、ユーザーが選択した氏名のstateは別々に管理します。
   */
  const [selectedName, setSelectedName] = useState('未選択')
  const selectEmployee = (name: string) => {
    setSelectedName(name)
  }

  return (
    <main className="container mt-4">
      <h1>社員一覧</h1>
      <p
        /* d. 選択中の社員名の表示
           選択中の社員名の仮の文字列 '未選択' を、選択中の氏名（selectedName）の値を表示するJSXの式に置き換えてください。
           解説: stateを表示することで、選択した社員名が即座に画面に反映されます。
         */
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
             <tbody> 内の仮の1行を、employees を map() で処理して社員1件につき1行の <tr> 要素を生成する記述に置き換えてください。
             1件分の社員情報を受け取る変数名は employee とし、各 <tr> の key に社員番号（employee.id）を指定してください。
             解説: map()に渡す関数が、社員ごとに1つの行を生成します。keyには一意な社員番号を使用します。
           */
          /* f. 社員情報と在席状況の表示
             各行に次の4つの <td> 要素を作成してください。
             1. 社員番号（employee.id）、氏名（employee.name）、部署（employee.department）を、それぞれのセルにJSXの式で表示してください。
             2. 在席状況（employee.isAtDesk）が true のときは '在席中'、false のときは '離席中' を表示するよう、4列目のセルに三項演算子を記述してください。
             3. 4列目の <td> の className も三項演算子で切り替え、true のときは 'text-success fw-bold'、false のときは 'text-danger fw-bold' を指定してください。
             解説: 配列の各オブジェクトの値を参照し、真偽値に応じて行内の表示と文字色を決定します。
           */
          /* g. 社員ごとの選択ボタンの設定
             各行の5列目（操作列）の <td> に［選択］ボタンを作成してください。
             type は 'button'、className は 'btn btn-outline-primary btn-sm' とします。
             onClick に、クリック時に selectEmployee を呼び出してその行の氏名（employee.name）を渡すアロー関数を指定してください。
             解説: map()で生成する各ボタンに、その時点のemployee.nameを渡すイベントハンドラーを設定します。
           */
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
