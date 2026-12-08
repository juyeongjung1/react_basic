// 演習 3.1. 社員カードをコンポーネントに分割する
// 社員1名分の情報を表示するコンポーネント

/* a. Propsの型の定義（EmployeeCard.tsx）
   型エイリアス EmployeeCardProps を定義してください。
   受け取るプロパティは次のとおりです。
   id: number  // 社員番号
   name: string  // 氏名
   department: string  // 部署
   解説: 親から受け取る3つの値の名前と型を定めます。
 */
type EmployeeCardProps = {
  id: number
  name: string
  department: string
}

/* b. Propsの受け取り（EmployeeCard.tsx）
   EmployeeCard の引数で EmployeeCardProps 型のPropsを受け取り、分割代入で社員番号（id）、氏名（name）、部署（department）を取り出してください。
   解説: 引数でPropsを分割代入すると、各項目を名前で参照できます。
 */
export default function EmployeeCard({ id, name, department }: EmployeeCardProps) {
  return (
    <div className="col-12 col-sm-6 col-lg-4">
      <div className="card h-100">
        <div
          /* c. 社員カードの表示（EmployeeCard.tsx）
             氏名（name）、部署（department）、社員番号（id）の3項目を、それぞれ仮の文字列 '未設定' に代えてJSXの式で表示してください。
             解説: 1枚のカードが親から受け取った社員の値を表示します。
           */
          className="card-body"
        >
          <h2 className="h5 card-title">{name}</h2>
          <p className="card-text">部署：{department}</p>
          <p className="card-text">社員番号：{id}</p>
        </div>
      </div>
    </div>
  )
}
