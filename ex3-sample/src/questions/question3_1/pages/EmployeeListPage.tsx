// 演習 3.1. 社員カードをコンポーネントに分割する
// 社員データをカード形式で並べる画面

/* d. 子コンポーネントの読み込みの確認（EmployeeListPage.tsx）
   社員ごとにカードを表示できるよう、
   社員カード（EmployeeCard）を
   components フォルダーから読み込んでいます。
   ファイルの先頭にあるインポートを確認してください。
   解説: 一覧で社員カードを使うため、
         そのファイルのデフォルトエクスポートを読み込みます。
 */
import EmployeeCard from '../components/EmployeeCard'

/* e. 社員データの確認（EmployeeListPage.tsx）
   カードに渡す4名分の社員データ（employees）は配列で用意してあります。
   各要素の社員番号（id）、氏名（name）、部署（department）を確認してください。
   詳細は、演習ガイドの演習3.1（手順 e）の表を参照してください。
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
      <div className="row g-3">
        {/* f. 社員カードの配置（EmployeeListPage.tsx）
            map() を使用し、社員データ（employees）の各要素に対して
            EmployeeCard を1つずつ配置してください。
            1件分の社員情報を受け取る変数名は employee とします。
            社員番号（employee.id）をProps id、
            氏名（employee.name）をProps name、
            部署（employee.department）をProps department に渡してください。
            key にも社員番号（employee.id）を指定してください。
            解説: 社員番号はkeyとしてReactがカードを識別するために使います。
                  カード内に表示する番号は別途idというPropsで渡します。
        */}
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
