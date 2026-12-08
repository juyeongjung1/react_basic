// 演習 2.4. 社員の選択ボタンを実装する

// a. 選択中の社員名の定義
// Reactから useState をインポートし、選択中の社員名を管理するstate selectedName を定義してください。
// 初期値は「未選択」、更新用関数名は setSelectedName とします。
// 解説：useStateを読み込み、選択中の氏名を描画の間で保持します。
import { useState } from 'react'

export default function Q2_4() {
  // a. 選択中の社員名の定義
  // Reactから useState をインポートし、選択中の社員名を管理するstate selectedName を定義してください。
  // 初期値は「未選択」、更新用関数名は setSelectedName とします。
  // 解説：未選択という初期値と、社員を選択した後の氏名を同じ文字列のstateで扱います。
  const [selectedName, setSelectedName] = useState('未選択')

  // b. 選択用の関数の作成
  // 文字列型の引数 name を受け取る selectEmployee 関数を作成してください。
  // 受け取った氏名で selectedName を更新します。
  // 解説：string型の引数で氏名を受け取るため、どの社員の行からも同じ関数を利用できます。
  const selectEmployee = (name: string) => {
    setSelectedName(name)
  }

  // c. 解除用の関数の作成
  // 引数のない clearSelection 関数を作成し、selectedName を「未選択」に戻してください。
  // 解説：選択解除は引数を必要とせず、初期表示の値に戻します。
  const clearSelection = () => {
    setSelectedName('未選択')
  }

  return (
    /* d. 選択中の社員の表示
     * 「選択中の社員：未選択」の「未選択」を、selectedName の値に置き換えてください。
     * 解説：選択や解除によるstateの変更がこの段落に表示されます。
     */
    <main className="container mt-4">
      <h1>社員の選択</h1>
      <p>選択中の社員：{selectedName}</p>

      <table className="table table-bordered w-auto">
        <thead className="table-light">
          <tr>
            <th scope="col">社員番号</th>
            <th scope="col">氏名</th>
            <th scope="col">操作</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>101</td>
            <td>田中 太郎</td>
            <td>
              <button
                /* e. 田中さんの選択
                 * 田中 太郎の行の［選択］ボタンに、クリック時に selectEmployee を呼び出し、氏名「田中 太郎」を渡す処理を記述してください。
                 * 解説：アロー関数を渡すと、田中さんの氏名をクリック時に引数として渡せます。
                 */
                type="button"
                className="btn btn-outline-primary btn-sm"
                aria-label="田中 太郎を選択"
                onClick={() => selectEmployee('田中 太郎')}
              >
                選択
              </button>
            </td>
          </tr>
          <tr>
            <td>102</td>
            <td>鈴木 花子</td>
            <td>
              <button
                /* f. 鈴木さんの選択
                 * 鈴木 花子の行の［選択］ボタンにも同様の処理を記述してください。
                 * 渡す氏名は「鈴木 花子」とします。
                 * 解説：同じ選択関数に鈴木さんの氏名を渡し、その行の選択を表します。
                 */
                type="button"
                className="btn btn-outline-primary btn-sm"
                aria-label="鈴木 花子を選択"
                onClick={() => selectEmployee('鈴木 花子')}
              >
                選択
              </button>
            </td>
          </tr>
        </tbody>
      </table>

      <button
        /* g. 選択解除
         * ［選択を解除］ボタンをクリックすると clearSelection が実行されるようにしてください。
         * 解説：関数参照を渡すと、描画時に呼び出さずクリックまで実行を待てます。
         */
        type="button"
        className="btn btn-secondary"
        onClick={clearSelection}
      >
        選択を解除
      </button>
    </main>
  )
}
