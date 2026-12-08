/* 演習 2.6. 社員一覧を表で表示し、社員を選択する */

/* a. Hookの読み込み
   Reactから useState をインポートしてください。
 */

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
   */

  /* c. 選択中の社員名と選択処理の定義
     選択中の氏名（selectedName）をstateとして定義してください。
     初期値は '未選択'、更新用関数名は setSelectedName とします。
     選択した社員の氏名をstateに反映する関数（selectEmployee）を作成してください。
     氏名（name）を文字列型の引数として受け取り、その値で選択中の氏名（selectedName）を更新してください。
   */

  return (
    <main className="container mt-4">
      <h1>社員一覧</h1>
      <p
        /* d. 選択中の社員名の表示
           選択中の社員名の仮の文字列 '未選択' を、選択中の氏名（selectedName）の値を表示するJSXの式に置き換えてください。
         */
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
             <tbody> 内の仮の1行を、employees を map() で処理して社員1件につき1行の <tr> 要素を生成する記述に置き換えてください。
             1件分の社員情報を受け取る変数名は employee とし、各 <tr> の key に社員番号（employee.id）を指定してください。
           */
          /* f. 社員情報と在席状況の表示
             各行に次の4つの <td> 要素を作成してください。
             1. 社員番号（employee.id）、氏名（employee.name）、部署（employee.department）を、それぞれのセルにJSXの式で表示してください。
             2. 在席状況（employee.isAtDesk）が true のときは '在席中'、false のときは '離席中' を表示するよう、4列目のセルに三項演算子を記述してください。
             3. 4列目の <td> の className も三項演算子で切り替え、true のときは 'text-success fw-bold'、false のときは 'text-danger fw-bold' を指定してください。
           */
          /* g. 社員ごとの選択ボタンの設定
             各行の5列目（操作列）の <td> に［選択］ボタンを作成してください。
             type は 'button'、className は 'btn btn-outline-primary btn-sm' とします。
             onClick に、クリック時に selectEmployee を呼び出してその行の氏名（employee.name）を渡すアロー関数を指定してください。
           */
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
