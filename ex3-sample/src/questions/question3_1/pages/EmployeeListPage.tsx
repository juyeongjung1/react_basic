// 演習 3.1. 社員カードをコンポーネントに分割する
// 社員データをカード形式で並べる画面

// e. 子コンポーネントの読み込み（EmployeeListPage.tsx）
// `EmployeeCard.tsx` の `EmployeeCard` をインポートしてください。
// 解説：一覧から子コンポーネントを参照できるように読み込む。
import EmployeeCard from '../components/EmployeeCard'

// d. 社員データの確認（EmployeeListPage.tsx）
// 配列 `employees` に第2章と同じ4名分の社員情報が定義されていることを確認してください。
// 解説：配列の1要素がカード1枚分のデータになる。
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
            `map()` を使用し、`employees` の各要素に対して `EmployeeCard` を1つずつ配置してください。各カードのProps `id`、`name`、`department` に社員情報を渡し、`key` に社員番号を指定してください。
            解説：mapで1件から1枚を作る。社員番号をkeyにすると、各カードを安定して識別できる。 */}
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
