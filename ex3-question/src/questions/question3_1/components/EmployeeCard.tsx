// 演習 3.1. 社員カードをコンポーネントに分割する
// 社員1名分の情報を表示するコンポーネント

/* a. Propsの型の定義（EmployeeCard.tsx）
   型エイリアス EmployeeCardProps を定義してください。
   受け取るプロパティは次のとおりです。
   id: number  // 社員番号
   name: string  // 氏名
   department: string  // 部署
 */

/* b. Propsの受け取り（EmployeeCard.tsx）
   EmployeeCard の引数で EmployeeCardProps 型のPropsを受け取り、分割代入で社員番号（id）、氏名（name）、部署（department）を取り出してください。
 */
export default function EmployeeCard() {
  return (
    <div className="col-12 col-sm-6 col-lg-4">
      <div className="card h-100">
        <div
          /* c. 社員カードの表示（EmployeeCard.tsx）
             氏名（name）、部署（department）、社員番号（id）の3項目を、それぞれ仮の文字列 '未設定' に代えてJSXの式で表示してください。
           */
          className="card-body"
        >
          <h2 className="h5 card-title">未設定</h2>
          <p className="card-text">部署：未設定</p>
          <p className="card-text">社員番号：未設定</p>
        </div>
      </div>
    </div>
  )
}
