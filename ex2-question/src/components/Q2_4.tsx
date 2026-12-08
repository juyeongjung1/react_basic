// 演習 2.4. 社員の選択ボタンを実装する

// a. 選択中の社員名の定義
// Reactから useState をインポートし、選択中の社員名を管理するstate selectedName を定義してください。
// 初期値は「未選択」、更新用関数名は setSelectedName とします。

export default function Q2_4() {
  // a. 選択中の社員名の定義
  // Reactから useState をインポートし、選択中の社員名を管理するstate selectedName を定義してください。
  // 初期値は「未選択」、更新用関数名は setSelectedName とします。

  // b. 選択用の関数の作成
  // 文字列型の引数 name を受け取る selectEmployee 関数を作成してください。
  // 受け取った氏名で selectedName を更新します。

  // c. 解除用の関数の作成
  // 引数のない clearSelection 関数を作成し、selectedName を「未選択」に戻してください。

  return (
    /* d. 選択中の社員の表示
     * 「選択中の社員：未選択」の「未選択」を、selectedName の値に置き換えてください。
     */
    <main className="container mt-4">
      <h1>社員の選択</h1>
      <p>選択中の社員：未選択</p>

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
                 */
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
              <button
                /* f. 鈴木さんの選択
                 * 鈴木 花子の行の［選択］ボタンにも同様の処理を記述してください。
                 * 渡す氏名は「鈴木 花子」とします。
                 */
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

      <button
        /* g. 選択解除
         * ［選択を解除］ボタンをクリックすると clearSelection が実行されるようにしてください。
         */
        type="button"
        className="btn btn-secondary"
      >
        選択を解除
      </button>
    </main>
  )
}
