/* 演習 2.3. 出勤場所に応じてプロフィールを切り替える */

/* a. Hookの読み込み
   Reactから useState をインポートしてください。
   解説：Reactが提供するHookを名前付きインポートで読み込みます。 */
import { useState } from 'react'

export default function Q2_3() {
  /* b. 出勤場所・写真・文字色のstateの定義
     次の3つのstateを定義してください。
     state名 / 更新用関数名 / 初期値
     workLocation / setWorkLocation / 未設定
     photoUrl / setPhotoUrl / /images/photo1.png
     workLocationClass / setWorkLocationClass / 空文字列
     解説：それぞれを文字列のstateとして管理します。この演習では、複数の表示用の値を更新用関数で変更する練習を行います。 */
  const [workLocation, setWorkLocation] = useState('未設定')
  const [photoUrl, setPhotoUrl] = useState('/images/photo1.png')
  const [workLocationClass, setWorkLocationClass] = useState('')

  const changeOfficeWork = () => {
    /* c. オフィス勤務への切り替え
       changeOfficeWork 関数内で、出勤場所を「新宿オフィス」、画像のパスを /images/photo2.png、文字色のクラスを text-primary fw-bold に更新してください。
       解説：3つの更新用関数を呼び出して、オフィス勤務の表示に必要な値を設定します。 */
    setWorkLocation('新宿オフィス')
    setPhotoUrl('/images/photo2.png')
    setWorkLocationClass('text-primary fw-bold')
  }

  const changeRemoteWork = () => {
    /* d. リモートワークへの切り替え
       changeRemoteWork 関数内で、出勤場所を「在宅勤務」、画像のパスを /images/photo3.png、文字色のクラスを text-danger fw-bold に更新してください。
       解説：別の勤務形態でも同じstateを使い、更新用関数に異なる値を渡します。 */
    setWorkLocation('在宅勤務')
    setPhotoUrl('/images/photo3.png')
    setWorkLocationClass('text-danger fw-bold')
  }

  return (
    <main className="container mt-4">
      <h1>社員情報</h1>
      <img
        /* e. プロフィール画像の表示
           <img> の src に photoUrl の値、alt に「田中 太郎」を指定してください。
           解説：画像のsrcにstateを指定すると、その値が変わった際に表示する画像も変わります。altには社員の氏名を指定します。 */
        src={photoUrl}
        alt="田中 太郎"
        width={140}
      />
      <p>氏名：田中 太郎</p>
      <p>部署：開発部</p>
      <p
        /* f. 出勤場所と文字色の表示
           出勤場所欄の「未設定」を workLocation の値に置き換え、className に workLocationClass の値を指定してください。
           解説：更新後の出勤場所とCSSクラスが、再レンダリング時に画面へ反映されます。 */
        className={workLocationClass}
      >出勤場所：{workLocation}</p>

      <hr />
      <h2 className="h5">本日の出勤場所</h2>
      <button
        /* g. ボタンと関数の対応の確認
           ［オフィス］で changeOfficeWork、［リモートワーク］で changeRemoteWork が実行されるように設定されています。各ボタンと関数の対応を確認してください。イベントの詳しい指定方法は2.4節で学習するため、この箇所は修正不要です。
           解説：onClickにはクリック時に呼び出す関数が指定されています。この節では関数の中のstate更新に集中します。 */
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
