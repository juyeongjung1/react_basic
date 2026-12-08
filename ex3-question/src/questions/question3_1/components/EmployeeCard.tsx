// 演習 3.1. 社員カードをコンポーネントに分割する
// 社員1名分の情報を表示するコンポーネント

// a. Propsの型の定義（EmployeeCard.tsx）
// 型エイリアス EmployeeCardProps を定義してください。
// プロパティは id（number型）、name（string型）、department（string型）とします。

// b. Propsの受け取り（EmployeeCard.tsx）
// 関数 EmployeeCard の引数で EmployeeCardProps 型のPropsを受け取り、分割代入で3つのプロパティの値を取り出してください。
export default function EmployeeCard() {
  return (
    <div className="col-12 col-sm-6 col-lg-4">
      <div className="card h-100">
        <div
          /* c. 社員カードの表示（EmployeeCard.tsx）
           * カード内の氏名、部署、社員番号の「未設定」を、受け取ったPropsの値に置き換えてください。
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
