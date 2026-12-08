// 演習 3.6. 登録ボタンから社員一覧へ移動する
// 社員データをカード形式で並べる画面

/* b. 社員登録画面へのリンク（EmployeeListPage.tsx）
   React Routerから Link をインポートし、［社員登録］ボタンをリンクに変更してください。
   to に '/exercise-3-6/employees/new' を指定し、表示文字列 '社員登録' と既存の装飾クラスを維持してください。
 */
import EmployeeCard from '../components/EmployeeCard'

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
      <button
        /* b. 社員登録画面へのリンク（EmployeeListPage.tsx）
           React Routerから Link をインポートし、［社員登録］ボタンをリンクに変更してください。
           to に '/exercise-3-6/employees/new' を指定し、表示文字列 '社員登録' と既存の装飾クラスを維持してください。
         */
        type="button" className="btn btn-primary mb-3"
      >社員登録</button>
      <div className="row g-3">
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
