// 演習 3.1. 社員カードをコンポーネントに分割する
// 社員データをカード形式で並べる画面

/* d. 子コンポーネントの読み込み（EmployeeListPage.tsx）
   components フォルダーにある EmployeeCard.tsx から EmployeeCard をインポートしてください。
   解説: 一覧で社員カードを使うため、そのファイルのデフォルトエクスポートを読み込みます。
 */
import EmployeeCard from '../components/EmployeeCard'

/* e. 社員データの定義（EmployeeListPage.tsx）
   定数 employees を、aの定義表のプロパティを持つ4名分のオブジェクトの配列で初期化してください。
   各オブジェクトには、下表に示した社員番号（id）、氏名（name）、部署（department）を指定してください。
   社員番号（id） / 氏名（name） / 部署（department）
   101 / '田中 太郎' / '開発部'
   102 / '鈴木 花子' / '総務部'
   103 / '佐藤 健一' / '営業部'
   104 / '伊藤 美咲' / '開発部'
   解説: 配列の各オブジェクトは、カードに渡す社員1名分の値を持ちます。
 */
const employees = [
  { id: 101, name: '田中 太郎', department: '開発部' },
  { id: 102, name: '鈴木 花子', department: '総務部' },
  { id: 103, name: '佐藤 健一', department: '営業部' },
  { id: 104, name: '伊藤 美咲', department: '開発部' }
]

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
           解説: 社員番号はkeyとしてReactがカードを識別するために使います。カード内に表示する番号は別途idというPropsで渡します。
         */
        className="row g-3"
      >
        {employees.map((employee) => (
          <EmployeeCard
            key={employee.id}
            id={employee.id}
            name={employee.name}
            department={employee.department}
          />
        ))}
      </div>
    </main>
  )
}
