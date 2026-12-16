/* 演習 2.6. 社員一覧を表で表示し、社員を選択する */

/* a. Hookの読み込みの確認
   選択中の氏名をstateで管理するため、Reactから useState を読み込んでいます。
   ファイルの先頭にあるインポートを確認してください。
 */
import { useState } from 'react'

export default function Q2_6() {
  /* b. 社員データの確認
     表の各行の元になる社員データ（employees）には、
     4名分のオブジェクトを用意してあります。
     各要素にどのプロパティと値が含まれるかを確認してください。
     詳細は、演習ガイドの演習2.6（手順 b）にある
     プロパティの定義表と社員データの一覧表を参照してください。
   */
  const employees = [
    { id: 101, name: '田中 太郎', department: '開発部', isAtDesk: true },
    { id: 102, name: '鈴木 花子', department: '総務部', isAtDesk: false },
    { id: 103, name: '佐藤 健一', department: '営業部', isAtDesk: true },
    { id: 104, name: '伊藤 美咲', department: '開発部', isAtDesk: false }
  ]

  /* c. 選択中の社員名と選択処理の確認
     1. 選択中の氏名（selectedName）の
        初期値が '未選択' であることを確認してください。
   */
  const [selectedName, setSelectedName] = useState('未選択')
  /* 2. 社員を選択する関数（selectEmployee）が、
        文字列型の引数（name）で氏名を受け取ることを確認してください。
   */
  const selectEmployee = (name: string) => {
    /* 3. 受け取った氏名（name）を
          更新用関数（setSelectedName）に渡していることを確認してください。
     */
    setSelectedName(name)
  }

  return (
    <main className="container mt-4">
      <h1>社員一覧</h1>
      {/* d. 選択中の社員名の表示の確認
          ［選択］の結果を表の上に反映するため、
          選択中の氏名（selectedName）を表示欄のJSXの式で
          参照していることを確認してください。
      */}
      <p>選択中の社員：{selectedName}</p>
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
        {/* e. 社員ごとの行の生成
            <tbody> の直後、仮の <tr> の直前に、
            社員データ（employees）を map() で処理するJSXの式を書き始め、
            仮の行の </tr> の直後で式を閉じてください。
            仮の行をひな形に、社員1件につき1行を返してください。
            1件分の変数名は employee とし、
            各 <tr> の key に社員番号（employee.id）を指定してください。
        */}
        <tbody>
          <tr>
            {/* f. 社員情報と在席状況の表示
                1〜4列目では、<td> の開始タグを閉じる > と </td> の間の
                '未設定' を置き換えてください。
                1. 1〜3列目には、
                   社員番号（employee.id）、氏名（employee.name）、
                   部署（employee.department）を
                   JSXの式で表示してください。
                2. 4列目には、在席状況（employee.isAtDesk）が
                   true なら '在席中'、false なら '離席中' と
                   表示する三項演算子を記述してください。
                3. 4列目の開始タグを閉じる > より前に
                   className を追加してください。
                同じ条件の三項演算子で true なら 'text-success fw-bold'、
                false なら 'text-danger fw-bold' を指定してください。
            */}
            <td>未設定</td>
            <td>未設定</td>
            <td>未設定</td>
            <td>未設定</td>
            <td>
              {/* g. 社員ごとの選択ボタンの設定
                  5列目の［選択］ボタンの開始タグを閉じる > より前に
                  onClick を追加してください。
                  クリック時に、選択した社員の氏名を記録する
                  関数（selectEmployee）に、
                  その行の氏名（employee.name）を渡す
                  アロー関数を指定してください。
              */}
              <button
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
