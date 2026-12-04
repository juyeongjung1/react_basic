// 演習 2.6. 社員一覧を表で表示する

export default function Q2_6() {
  // a. 社員データの確認
  // `employees` に社員情報が4件格納されていることを確認してください。
  // 解説：配列の1要素が1人の社員情報に対応する。
  const employees = [
    { id: 101, name: '田中 太郎', department: '開発部' },
    { id: 102, name: '鈴木 花子', department: '総務部' },
    { id: 103, name: '佐藤 健一', department: '営業部' },
    { id: 104, name: '伊藤 美咲', department: '開発部' }
  ]

  return (
    <main className="container mt-4">
      <h1>社員一覧</h1>
      <table className="table table-bordered w-auto">
        {/* b. 表の構成の確認
            `<thead>` に「社員番号」「氏名」「部署」の見出しがあることを確認してください。
            解説：列見出しは固定し、データに対応する行だけを繰り返す。 */}
        <thead className="table-light">
          <tr>
            <th scope="col">社員番号</th>
            <th scope="col">氏名</th>
            <th scope="col">部署</th>
          </tr>
        </thead>
        <tbody>
          {/* c. 社員ごとの行の生成
              `<tbody>` 内で `employees` を `map()` で処理し、1件につき `<tr>` を1行生成してください。1件分の変数名は `employee` とします。
              解説：mapで配列の各要素を1つの表の行に変換する。 */}
          {/* d. 行の識別
              各 `<tr>` の `key` に、一意な `employee.id` を指定してください。
              解説：並び順が変わっても同じ社員を識別できる、一意な社員番号をkeyに使う。 */}
          {employees.map((employee) => (
            <tr key={employee.id}>
              {/* e. 各列の値の表示
                  各セルの「未設定」を、`employee` の `id`、`name`、`department` の値に置き換えてください。
                  解説：現在の社員を表すemployeeから各列の値を読み出す。 */}
              <td>{employee.id}</td>
              <td>{employee.name}</td>
              <td>{employee.department}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  )
}
