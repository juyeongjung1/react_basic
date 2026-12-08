/* 演習 2.3. 出勤場所に応じてプロフィールを切り替える */

/* a. Hookの読み込み
   Reactから useState をインポートしてください。 */

export default function Q2_3() {
  /* b. 出勤場所・写真・文字色のstateの定義
     次の3つのstateを定義してください。
     state名 / 更新用関数名 / 初期値
     workLocation / setWorkLocation / 未設定
     photoUrl / setPhotoUrl / /images/photo1.png
     workLocationClass / setWorkLocationClass / 空文字列 */

  const changeOfficeWork = () => {
    /* c. オフィス勤務への切り替え
       changeOfficeWork 関数内で、出勤場所を「新宿オフィス」、画像のパスを /images/photo2.png、文字色のクラスを text-primary fw-bold に更新してください。 */

  }

  const changeRemoteWork = () => {
    /* d. リモートワークへの切り替え
       changeRemoteWork 関数内で、出勤場所を「在宅勤務」、画像のパスを /images/photo3.png、文字色のクラスを text-danger fw-bold に更新してください。 */

  }

  return (
    <main className="container mt-4">
      <h1>社員情報</h1>
      <img
        /* e. プロフィール画像の表示
           <img> の src に photoUrl の値、alt に「田中 太郎」を指定してください。 */

        width={140}
      />
      <p>氏名：田中 太郎</p>
      <p>部署：開発部</p>
      <p
        /* f. 出勤場所と文字色の表示
           出勤場所欄の「未設定」を workLocation の値に置き換え、className に workLocationClass の値を指定してください。 */

      >出勤場所：未設定</p>

      <hr />
      <h2 className="h5">本日の出勤場所</h2>
      <button
        /* g. ボタンと関数の対応の確認
           ［オフィス］で changeOfficeWork、［リモートワーク］で changeRemoteWork が実行されるように設定されています。各ボタンと関数の対応を確認してください。イベントの詳しい指定方法は2.4節で学習するため、この箇所は修正不要です。 */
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
