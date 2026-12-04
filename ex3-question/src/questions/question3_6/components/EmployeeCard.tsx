// 演習 3.6. 登録ボタンから社員一覧へ移動する
// 社員1名分の情報を表示するコンポーネント

import { Link } from 'react-router'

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
          <Link className="btn btn-outline-primary btn-sm" to={`/exercise-3-6/employees/${id}`}>詳細</Link>
        </div>
      </div>
    </div>
  )
}
