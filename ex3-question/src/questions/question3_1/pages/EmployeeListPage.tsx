// 演習 3.1. 社員カードをコンポーネントに分割する
// 社員データをカード形式で並べる画面

/* d. 子コンポーネントの読み込み（EmployeeListPage.tsx）
   components フォルダーにある EmployeeCard.tsx から EmployeeCard をインポートしてください。
 */

/* e. 社員データの定義（EmployeeListPage.tsx）
   定数 employees を、aの定義表のプロパティを持つ4名分のオブジェクトの配列で初期化してください。
   各オブジェクトには、下表に示した社員番号（id）、氏名（name）、部署（department）を指定してください。
   社員番号（id） / 氏名（name） / 部署（department）
   101 / '田中 太郎' / '開発部'
   102 / '鈴木 花子' / '総務部'
   103 / '佐藤 健一' / '営業部'
   104 / '伊藤 美咲' / '開発部'
 */

export default function EmployeeListPage() {
  return (
    <main className="container mt-4">
      <h1>社員一覧</h1>
      <div
        /* f. 社員カードの配置（EmployeeListPage.tsx）
           map() を使用し、社員データ（employees）の各要素に対して EmployeeCard を1つずつ配置してください。
           1件分の社員情報を受け取る変数名は employee とします。
           社員番号（employee.id）をProps id、氏名（employee.name）をProps name、部署（employee.department）をProps department に渡してください。
           key にも社員番号（employee.id）を指定してください。
         */
        className="row g-3"
      >
      </div>
    </main>
  )
}
