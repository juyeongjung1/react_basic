/* 演習 2.3. 出勤場所に応じてプロフィールを切り替える */

/* a. Hookの読み込み
   Reactから useState をインポートしてください。
 */

export default function Q2_3() {
  /* b. 出勤場所・写真・文字色のstateの定義
     出勤場所、プロフィール画像のパス、文字色のクラスを管理する
     3つのstateを定義してください。
     詳細は、演習ガイドの演習2.3（手順 b）の表を参照してください。
   */

  const changeOfficeWork = () => {
    /* c. オフィス勤務への切り替え
       オフィス勤務の表示に切り替える関数（changeOfficeWork）の中で、
       各stateの更新用関数を使い、
       出勤場所（workLocation）を '新宿オフィス'、
       画像のパス（photoUrl）を '/images/photo2.png'、
       文字色のクラス（workLocationClass）を 'text-primary fw-bold' に
       更新してください。
     */

  }

  const changeRemoteWork = () => {
    /* d. リモートワークへの切り替え
       リモートワークの表示に切り替える関数（changeRemoteWork）の中で、
       各stateの更新用関数を使い、
       出勤場所（workLocation）を '在宅勤務'、
       画像のパス（photoUrl）を '/images/photo3.png'、
       文字色のクラス（workLocationClass）を 'text-danger fw-bold' に
       更新してください。
     */

  }

  return (
    <main className="container mt-4">
      <h1>社員情報</h1>
      {/* e. プロフィール画像の表示
          <img> の src に画像のパス（photoUrl）の値をJSXの式で指定し、
          alt に固定の文字列 '田中 太郎' を指定してください。
      */}
      <img width={140} />
      <p>氏名：田中 太郎</p>
      <p>部署：開発部</p>
      {/* f. 出勤場所の表示と文字色の設定
          出勤場所を表示する <p> 要素に、次の2つの処理を記述してください。
          1. 仮の文字列 '未設定' を、
             出勤場所（workLocation）の値を表示する
             JSXの式に置き換えてください。
          2. className に文字色のクラス（workLocationClass）の値を
             JSXの式で指定してください。
      */}
      <p>出勤場所：未設定</p>

      <hr />
      <h2 className="h5">本日の出勤場所</h2>
      {/* g. ボタンと関数の対応の確認
          1. ［オフィス］の onClick に changeOfficeWork が
             指定されていることを確認してください。
          2. ［リモートワーク］の onClick に changeRemoteWork が
             指定されていることを確認してください。
          イベントの詳しい指定方法は2.4節で学習するため、
          この箇所は修正不要です。
      */}
      <button
        type="button"
        className="btn btn-outline-primary me-2"
        onClick={changeOfficeWork}
      >オフィス</button>
      <button type="button" className="btn btn-outline-primary" onClick={changeRemoteWork}>
        リモートワーク
      </button>
    </main>
  )
}
