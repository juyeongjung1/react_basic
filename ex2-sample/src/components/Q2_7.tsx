/* 演習 2.7. 社員登録フォームと入力内容の確認欄を作る */

/* a. Hookの読み込み
   Reactから useState をインポートしてください。
   解説: フォームの各入力値をstateで管理するために読み込みます。
 */
import { useState } from 'react'

export default function Q2_7() {
  /* b. フォームのstateの定義
     次の4つのstateを定義してください。
     state名（意味） / 更新用関数名 / 初期値
     name（氏名） / setName / ''
     department（部署） / setDepartment / '未設定'
     workLocation（勤務先） / setWorkLocation / '新宿オフィス'
     hasReactExperience（Reactの経験の有無） / setHasReactExperience / false
     解説: 文字列で管理する3項目と、真偽値で管理するチェックボックスを区別します。
   */
  const [name, setName] = useState('')
  const [department, setDepartment] = useState('未設定')
  const [workLocation, setWorkLocation] = useState('新宿オフィス')
  const [hasReactExperience, setHasReactExperience] = useState(false)

  /* g. 入力内容のクリア処理
     フォームの入力内容を初期値に戻す関数（clearForm）を引数なしで作成してください。
     氏名（name）を ''（空文字列）、部署（department）を '未設定'、勤務先（workLocation）を '新宿オフィス'、Reactの経験の有無（hasReactExperience）を false に戻してください。
     ［入力をクリア］の onClick に clearForm を指定してください。
     解説: stateを初期値に戻すことで、valueとcheckedを通じて入力欄も初期状態に戻ります。
   */
  const clearForm = () => {
    setName('')
    setDepartment('未設定')
    setWorkLocation('新宿オフィス')
    setHasReactExperience(false)
  }

  return (
    <main className="container mt-4">
      <h1>社員登録</h1>
      <div className="mb-3">
        <label htmlFor="employeeName" className="form-label">氏名</label>
        <input
          /* c. 氏名入力欄との連動
             氏名入力欄の <input> に value と onChange を指定してください。
             value に氏名（name）の値を設定し、入力時にはイベントオブジェクトの target.value から取得した値で氏名（name）を更新してください。
             解説: 入力値はイベントオブジェクトのtarget.valueから取得し、stateを更新します。
           */
          id="employeeName"
          type="text"
          className="form-control"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="mb-3">
        <label htmlFor="department" className="form-label">部署</label>
        <select
          /* d. 部署選択欄との連動
             部署の <select> に value と onChange を指定してください。
             value に部署（department）の値を設定し、選択時にはイベントオブジェクトの target.value から取得した値で部署（department）を更新してください。
             解説: valueで選択状態を制御し、target.valueで選択した部署を取得します。
           */
          id="department"
          className="form-select"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        >
          <option value="未設定">未設定</option>
          <option value="営業部">営業部</option>
          <option value="開発部">開発部</option>
          <option value="総務部">総務部</option>
        </select>
      </div>
      <div className="mb-3">
        <p className="form-label">勤務先</p>
        <div className="form-check form-check-inline">
          <input
            /* e. 勤務先のラジオボタンとの連動
               2つのラジオボタンの checked と onChange を指定してください。
               勤務先（workLocation）が、各ラジオボタンの value（'新宿オフィス' または '在宅勤務'）と一致するときだけチェックされるようにしてください。
               選択時にはイベントオブジェクトの target.value から取得した値で勤務先（workLocation）を更新してください。
               解説: 同じstateと各選択肢のvalueを比較してcheckedを決定します。変更時はtarget.valueを使います。
             */
            id="office"
            type="radio"
            name="workLocation"
            value="新宿オフィス"
            className="form-check-input"
            checked={workLocation === '新宿オフィス'}
            onChange={(e) => setWorkLocation(e.target.value)}
          />
          <label htmlFor="office" className="form-check-label">新宿オフィス</label>
        </div>
        <div className="form-check form-check-inline">
          <input
            /* e. 勤務先のラジオボタンとの連動
               2つのラジオボタンの checked と onChange を指定してください。
               勤務先（workLocation）が、各ラジオボタンの value（'新宿オフィス' または '在宅勤務'）と一致するときだけチェックされるようにしてください。
               選択時にはイベントオブジェクトの target.value から取得した値で勤務先（workLocation）を更新してください。
               解説: 同じstateと各選択肢のvalueを比較してcheckedを決定します。変更時はtarget.valueを使います。
             */
            id="remote"
            type="radio"
            name="workLocation"
            value="在宅勤務"
            className="form-check-input"
            checked={workLocation === '在宅勤務'}
            onChange={(e) => setWorkLocation(e.target.value)}
          />
          <label htmlFor="remote" className="form-check-label">在宅勤務</label>
        </div>
      </div>
      <div className="form-check mb-3">
        <input
          /* f. チェックボックスとの連動
             ［Reactの経験あり］の <input> の checked にReactの経験の有無（hasReactExperience）の値を指定してください。
             onChange で、イベントオブジェクトの target.checked から取得した真偽値を使ってReactの経験の有無（hasReactExperience）を更新してください。
             解説: チェックボックスの状態はtarget.checkedから真偽値として取得します。
           */
          id="hasReactExperience"
          type="checkbox"
          className="form-check-input"
          checked={hasReactExperience}
          onChange={(e) => setHasReactExperience(e.target.checked)}
        />
        <label htmlFor="hasReactExperience" className="form-check-label">Reactの経験あり</label>
      </div>
      <button
        /* g. 入力内容のクリア処理
           フォームの入力内容を初期値に戻す関数（clearForm）を引数なしで作成してください。
           氏名（name）を ''（空文字列）、部署（department）を '未設定'、勤務先（workLocation）を '新宿オフィス'、Reactの経験の有無（hasReactExperience）を false に戻してください。
           ［入力をクリア］の onClick に clearForm を指定してください。
           解説: stateを初期値に戻すことで、valueとcheckedを通じて入力欄も初期状態に戻ります。
         */
        type="button"
        className="btn btn-secondary mb-3"
        onClick={clearForm}
      >入力をクリア</button>
      <h2
        /* h. 確認欄の表示
           「入力内容の確認」の下にある4つの <p> 要素に、以下の内容を表示してください。
           1. 氏名（name）をJSXの式で表示してください。空文字列 '' の場合は、論理OR演算子（||）を使って '未入力' と表示してください。
           2. 部署（department）の値をJSXの式で表示してください。
           3. 勤務先（workLocation）の値をJSXの式で表示してください。
           さらに、その <p> の className に三項演算子を使い、勤務先（workLocation）が '新宿オフィス' の場合は 'text-primary fw-bold'、'在宅勤務' の場合は 'text-danger fw-bold' を指定してください。
           4. Reactの経験の有無（hasReactExperience）を条件にした三項演算子で、true の場合は 'あり'、false の場合は 'なし' を表示してください。
           解説: 入力欄と確認欄は同じstateを使用します。空文字列の表示と、勤務先に応じた色・経験の文言を条件式で決定します。
         */
        className="h5"
      >入力内容の確認</h2>
      <p>氏名：{name || '未入力'}</p>
      <p>部署：{department}</p>
      <p
        className={workLocation === '新宿オフィス' ? 'text-primary fw-bold' : 'text-danger fw-bold'}
      >勤務先：{workLocation}</p>
      <p>Reactの経験：{hasReactExperience ? 'あり' : 'なし'}</p>
    </main>
  )
}
