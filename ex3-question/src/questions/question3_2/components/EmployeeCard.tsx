// 演習 3.2. URLに応じて画面を切り替える
// 社員1名分の情報を表示するコンポーネント

type EmployeeCardProps = {
  id: number
  name: string
  department: string
}

export default function EmployeeCard({ id, name, department }: EmployeeCardProps) {
  return (
    <div className="col-12 col-sm-6 col-lg-4">
      <div className="card h-100">
        <div className="card-body">
          <h2 className="h5 card-title">{name}</h2>
          <p className="card-text">部署：{department}</p>
          <p className="card-text">社員番号：{id}</p>
        </div>
      </div>
    </div>
  )
}
