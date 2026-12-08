/* 演習 2.2. プロフィール画面に社員情報を表示する */

export default function Q2_2() {
  /* a. 社員情報の定義
     定数 employee を宣言し、次のプロパティを持つオブジェクトで初期化してください。
     name：田中 太郎
     department：開発部
     workLocation：新宿オフィス
     photoUrl：/images/photo2.png
     workLocationClass：text-primary fw-bold
     解説：関連する社員情報と表示用の値を、1つのオブジェクトにまとめます。 */
  const employee = {
    name: '田中 太郎',
    department: '開発部',
    workLocation: '新宿オフィス',
    photoUrl: '/images/photo2.png',
    workLocationClass: 'text-primary fw-bold'
  }

  return (
    <main className="container mt-4">
      <h1>社員情報</h1>

      <img
        /* b. プロフィール画像の設定
           <img> の src に employee の画像のパス、alt に氏名を指定してください。
           解説：固定の文字列を直接書く代わりに、波括弧で囲んだ
           JavaScriptの式を属性に指定できます。 */
        src={employee.photoUrl}
        alt={employee.name}
        width={140}
      />

      <p
        /* c. 社員情報の表示
           氏名・部署・出勤場所の「未設定」を、それぞれ
           employee の対応するプロパティの値に置き換えてください。
           解説：オブジェクト名.プロパティ名で取得した値を、JSXに表示します。 */
      >氏名：{employee.name}</p>
      <p>部署：{employee.department}</p>

      <p
        /* d. 出勤場所の文字色の設定
           出勤場所を表示する <p> の className に、
           employee の文字色のクラスを指定してください。
           解説：className にクラス名を格納したプロパティの値を指定すると、
           Bootstrapの文字色（青色）と太字のスタイルが適用されます。 */
        className={employee.workLocationClass}
      >出勤場所：{employee.workLocation}</p>
    </main>
  )
}
