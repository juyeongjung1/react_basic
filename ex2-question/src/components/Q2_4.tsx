// 演習 2.4. 社員の選択ボタンを実装する

import { useState } from 'react'

export default function Q2_4() {
  const [selectedName, setSelectedName] = useState('未選択')

  // a. 選択用の関数の確認
  // `selectEmployee` が引数の氏名で `selectedName` を更新することを確認してください。
  const selectEmployee = (name: string) => {
    setSelectedName(name)
  }

  // b. 解除用の関数の確認
  // `clearSelection` が表示を「未選択」に戻すことを確認してください。
  const clearSelection = () => {
    setSelectedName('未選択')
  }

  return (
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
              {/* c. 田中さんの選択
                  田中 太郎の行の［選択］に `onClick` を追加し、クリック時に `selectEmployee` に「田中 太郎」を渡してください。 */}
              <button
                type="button"
                className="btn btn-outline-primary btn-sm"
                aria-label="田中 太郎を選択"
              >
                選択
              </button>
            </td>
          </tr>
          <tr>
            <td>102</td>
            <td>鈴木 花子</td>
            <td>
              {/* d. 鈴木さんの選択
                  鈴木 花子の行の［選択］に `onClick` を追加し、クリック時に `selectEmployee` に「鈴木 花子」を渡してください。 */}
              <button
                type="button"
                className="btn btn-outline-primary btn-sm"
                aria-label="鈴木 花子を選択"
              >
                選択
              </button>
            </td>
          </tr>
        </tbody>
      </table>

      {/* e. 選択解除
          ［選択を解除］の `onClick` に `clearSelection` を指定してください。 */}
      <button
        type="button"
        className="btn btn-secondary"
      >
        選択を解除
      </button>
    </main>
  )
}
