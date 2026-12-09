/* 演習 2.6. 社員一覧を表で表示し、社員を選択する */

/* a. Hookの読み込みの確認
   選択中の氏名をstateで管理するため、Reactから useState を読み込んでいます。
   ファイルの先頭にあるインポートを確認してください。
 */
import { useState } from 'react'

export default function Q2_6() {
  /* b. 社員データの確認
     表の各行の元になる社員データ（employees）には、4名分のオブジェクトを用意してあります。
     各要素にどのプロパティと値が含まれるかを確認してください。
   */
  const employees = [
    { id: 101, name: '田中 太郎', department: '開発部', isAtDesk: true },
    { id: 102, name: '鈴木 花子', department: '総務部', isAtDesk: false },
    { id: 103, name: '佐藤 健一', department: '営業部', isAtDesk: true },
    { id: 104, name: '伊藤 美咲', department: '開発部', isAtDesk: false }
  ]

  /* c. 選択中の社員名と選択処理の確認
     選択中の氏名（selectedName）の初期値は '未選択' です。
     選択した社員の氏名を記録する関数（selectEmployee）が、文字列型の引数で受け取った氏名（name）を氏名の更新用関数（setSelectedName）に渡すことを確認してください。
   */
  const [selectedName, setSelectedName] = useState('未選択')
  const selectEmployee = (name: string) => {
    setSelectedName(name)
  }

  return (
    <main className="container mt-4">
      <h1>社員一覧</h1>
      <p
        /* d. 選択中の社員名の表示の確認
           ［選択］の結果を表の上に反映するため、選択中の氏名（selectedName）を表示欄のJSXの式で参照していることを確認してください。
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
           */
        >
          <tr>
            <td
              /* f. 社員情報と在席状況の表示
                 各行に次の4つの <td> 要素を作成してください。
                 1. 社員番号（employee.id）、氏名（employee.name）、部署（employee.department）を、それぞれのセルにJSXの式で表示してください。
                 2. 在席状況（employee.isAtDesk）が true のときは '在席中'、false のときは '離席中' を表示するよう、4列目のセルに三項演算子を記述してください。
                 3. 4列目の <td> の className も三項演算子で切り替え、true のときは 'text-success fw-bold'、false のときは 'text-danger fw-bold' を指定してください。
               */
            >未設定</td>
            <td>未設定</td>
            <td>未設定</td>
            <td>未設定</td>
            <td>
              <button
                /* g. 社員ごとの選択ボタンの設定
                   各行の5列目（操作列）の <td> に［選択］ボタンを作成してください。
                   type は 'button'、className は 'btn btn-outline-primary btn-sm' とします。
                   onClick に、クリック時に selectEmployee を呼び出してその行の氏名（employee.name）を渡すアロー関数を指定してください。
                 */
                type="button"
                className="btn btn-outline-primary btn-sm"
              >選択</button>
            </td>
          </tr>
        </tbody>
      </table>
    </main>
  )
}
