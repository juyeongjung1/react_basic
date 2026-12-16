// 演習 3.5. 社員番号をURLから取得する
// 社員1名分の情報を表示するコンポーネント

/* c. Linkのインポートの確認（EmployeeCard.tsx）
   詳細画面へのリンクに使う Link が 'react-router' から
   名前付きインポートされていることを確認してください。
   解説: 各カードに画面遷移用のLinkを配置します。
 */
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
          {/* d. 詳細リンクの設定（EmployeeCard.tsx）
              カードの［詳細］ボタンを Link 要素に置き換えてください。
              to には、Propsで受け取った社員番号（id）を含むURLを
              テンプレートリテラルで設定してください。
              移動先は /exercise-3-5/employees/社員番号 の形式です
              （例 '/exercise-3-5/employees/101'）。
              表示文字列 '詳細' と既存の装飾クラスを維持してください。
              解説: カードのidをパスに含めると、その社員の詳細に移動できます。
          */}
          <Link className="btn btn-outline-primary btn-sm" to={`/exercise-3-5/employees/${id}`}>詳細</Link>
        </div>
      </div>
    </div>
  )
}
