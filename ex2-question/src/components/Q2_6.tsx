// 演習 2.6. 社員一覧を表で表示する

export default function Q2_6() {
  // a. 社員データの定義
  // 定数 employees を宣言し、次の4件の社員情報をオブジェクトの配列として定義してください。
  // プロパティ名は id（社員番号：数値）、name（氏名：文字列）、department（部署：文字列）とします。
  // | id | name | department |
  // | --- | --- | --- |
  // | 101 | 田中 太郎 | 開発部 |
  // | 102 | 鈴木 花子 | 総務部 |
  // | 103 | 佐藤 健一 | 営業部 |
  // | 104 | 伊藤 美咲 | 開発部 |

  return (
    <main className="container mt-4">
      <h1>社員一覧</h1>
      <table className="table table-bordered w-auto">
        <thead className="table-light">
          <tr>
            <th scope="col">社員番号</th>
            <th scope="col">氏名</th>
            <th scope="col">部署</th>
          </tr>
        </thead>
        <tbody
          /* b. 社員ごとの行の生成
           * <tbody> 内の仮の1行を、employees を map() で処理して社員1件につき1行の <tr> を生成する記述に置き換えてください。
           * 1件分の社員情報を受け取る変数名は employee とします。
           */
          /* c. 行の識別
           * 生成する各 <tr> の key に、社員番号を指定してください。
           */
          /* d. 各列の値の表示
           * 1行の中に3つの <td> を配置し、employee の社員番号、氏名、部署の順に値を表示してください。
           */
        >
          <tr>
            <td>未設定</td>
            <td>未設定</td>
            <td>未設定</td>
          </tr>
        </tbody>
      </table>
    </main>
  )
}
