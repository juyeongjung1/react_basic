/* 演習 2.2. プロフィール画面に社員情報を表示する */

export default function Q2_2() {
  /* a. 社員情報の定義
     定数 employee を宣言し、
     社員1名分の情報を持つオブジェクトで初期化してください。
     詳細は、演習ガイドの演習2.2（手順 a）の表を参照してください。
   */


  return (
    <main className="container mt-4">
      <h1>社員情報</h1>

      {/* b. プロフィール画像の設定
          <img> の src に画像のパス（employee.photoUrl）、
          alt に氏名（employee.name）を、
          JSXの式を使って指定してください。
      */}
      <img width={140} />

      {/* c. 氏名と部署の表示
          氏名（employee.name）と部署（employee.department）の
          2つの <p> 要素について、仮の文字列 '未設定' を、
          それぞれのプロパティの値を表示する
          JSXの式に置き換えてください。
      */}
      <p>氏名：未設定</p>
      <p>部署：未設定</p>

      {/* d. 出勤場所の表示と文字色の設定
          出勤場所を表示する <p> 要素に、次の2つの処理を記述してください。
          1. 出勤場所（employee.workLocation）を表示するため、
             '未設定' をそのプロパティの値を表示する
             JSXの式に置き換えてください。
          2. className に文字色のクラス（employee.workLocationClass）の値を、
             JSXの式を使って指定してください。
      */}
      <p>出勤場所：未設定</p>
    </main>
  )
}
