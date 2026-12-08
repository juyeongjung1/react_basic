/* 演習 2.2. プロフィール画面に社員情報を表示する */

export default function Q2_2() {
  /* a. 社員情報の定義
     定数 employee を宣言し、次のプロパティを持つオブジェクトで初期化してください。
     name: '田中 太郎',  // 氏名
     department: '開発部',  // 部署
     workLocation: '新宿オフィス',  // 出勤場所
     photoUrl: '/images/photo2.png',  // プロフィール画像のパス
     workLocationClass: 'text-primary fw-bold'  // 出勤場所の文字色・太さを指定するクラス
   */


  return (
    <main className="container mt-4">
      <h1>社員情報</h1>

      <img
        /* b. プロフィール画像の設定
           <img> の src に画像のパス（employee.photoUrl）、alt に氏名（employee.name）を、JSXの式を使って指定してください。
         */

        width={140}
      />

      <p
        /* c. 氏名と部署の表示
           氏名（employee.name）と部署（employee.department）の2つの <p> 要素について、仮の文字列 '未設定' を、それぞれのプロパティの値を表示するJSXの式に置き換えてください。
         */
      >氏名：未設定</p>
      <p>部署：未設定</p>

      <p
        /* d. 出勤場所の表示と文字色の設定
           出勤場所を表示する <p> 要素に、次の2つの処理を記述してください。
           1. 出勤場所（employee.workLocation）を表示するため、'未設定' をそのプロパティの値を表示するJSXの式に置き換えてください。
           2. className に文字色のクラス（employee.workLocationClass）の値を、JSXの式を使って指定してください。
         */

      >出勤場所：未設定</p>
    </main>
  )
}
