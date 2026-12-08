/* 演習 2.2. プロフィール画面に社員情報を表示する */

export default function Q2_2() {
  /* a. 社員情報の定義
     定数 employee を宣言し、次のプロパティを持つオブジェクトで初期化してください。
     name：田中 太郎
     department：開発部
     workLocation：新宿オフィス
     photoUrl：/images/photo2.png
     workLocationClass：text-primary fw-bold */


  return (
    <main className="container mt-4">
      <h1>社員情報</h1>

      <img
        /* b. プロフィール画像の設定
           <img> の src に employee の画像のパス、alt に氏名を指定してください。 */

        width={140}
      />

      <p
        /* c. 社員情報の表示
           氏名・部署・出勤場所の「未設定」を、それぞれ
           employee の対応するプロパティの値に置き換えてください。 */
      >氏名：未設定</p>
      <p>部署：未設定</p>

      <p
        /* d. 出勤場所の文字色の設定
           出勤場所を表示する <p> の className に、
           employee の文字色のクラスを指定してください。 */

      >出勤場所：未設定</p>
    </main>
  )
}
