/* 演習 2.6. 社員一覧を表で表示し、社員を選択する */

/* a. Hookの読み込み
   Reactから useState をインポートしてください。 */

export default function Q2_6() {
  /* b. 社員データの定義
     定数 employees を宣言し、次の4件の社員情報をオブジェクトの配列として定義してください。id は数値、name と department は文字列、isAtDesk は真偽値とします。
     id / name / department / isAtDesk
     101 / 田中 太郎 / 開発部 / true
     102 / 鈴木 花子 / 総務部 / false
     103 / 佐藤 健一 / 営業部 / true
     104 / 伊藤 美咲 / 開発部 / false */

  /* c. 選択中の社員名と選択処理の定義
     selectedName を初期値「未選択」、更新用関数名 setSelectedName のstateとして定義してください。文字列型の引数 name を受け取る selectEmployee 関数を作成し、その値で selectedName を更新してください。 */

  return (
    <main className="container mt-4">
      <h1>社員一覧</h1>
      <p
        /* d. 選択中の社員名の表示
           「選択中の社員：未選択」の「未選択」を selectedName の値に置き換えてください。 */
      >選択中の社員：未選択</p>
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
             <tbody> 内の仮の1行を、employees を map() で処理して社員1件につき1行の <tr> を生成する記述に置き換えてください。1件分の変数名を employee とし、各行の key には社員番号を指定してください。 */
          /* f. 社員情報と在席状況の表示
             各行に社員番号・氏名・部署・在席状況を表示してください。在席状況は三項演算子で「在席中」と「離席中」を切り替え、在席状況の <td> に text-success fw-bold または text-danger fw-bold を指定してください。 */
          /* g. 社員ごとの選択ボタンの設定
             各行の操作列に［選択］ボタンを配置し、クリック時に selectEmployee へその行の社員名を渡してください。ボタンには btn btn-outline-primary btn-sm を指定します。 */
        >
          <tr>
            <td>未設定</td>
            <td>未設定</td>
            <td>未設定</td>
            <td>未設定</td>
            <td><button type="button" className="btn btn-outline-primary btn-sm">選択</button></td>
          </tr>
        </tbody>
      </table>
    </main>
  )
}
