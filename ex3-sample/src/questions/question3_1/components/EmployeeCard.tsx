// 演習 3.1. 社員カードをコンポーネントに分割する
// 社員1名分の情報を表示するコンポーネント

// a. Propsの型の定義（EmployeeCard.tsx）
// 型エイリアス `EmployeeCardProps` を定義し、`id`（number型）、`name`（string型）、`department`（string型）の3つのプロパティを指定してください。
// 解説：Propsの型で、親が渡す社員情報の名前と型を決める。
type EmployeeCardProps = {
  id: number
  name: string
  department: string
}

// b. Propsの受け取り（EmployeeCard.tsx）
// 関数 `EmployeeCard` の引数で `EmployeeCardProps` 型のPropsを受け取り、分割代入で `id`、`name`、`department` を取り出してください。
// 解説：引数で分割代入すると、オブジェクトの各値を名前で取り出せる。
export default function EmployeeCard({ id, name, department }: EmployeeCardProps) {
  return (
    <div className="col-12 col-sm-6 col-lg-4">
      <div className="card h-100">
        <div className="card-body">
          {/* c. 社員カードの表示（EmployeeCard.tsx）
              カード内の氏名、部署、社員番号の「未設定」を、受け取ったPropsの値に置き換えてください。
              解説：受け取った値を表示するので、同じカードを異なる社員に使える。 */}
          <h2 className="h5 card-title">{name}</h2>
          <p className="card-text">部署：{department}</p>
          <p className="card-text">社員番号：{id}</p>
        </div>
      </div>
    </div>
  )
}
