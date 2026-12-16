/* 演習 2.7. 社員登録フォームと入力内容の確認欄を作る */

/* a. Hookの読み込みの確認（Q2_7.tsx）
   フォームの各入力値をstateで管理するため、Reactから useState を読み込んでいます。
   ファイルの先頭にあるインポートを確認してください。
   解説: フォームの各入力値をstateで管理するために読み込みます。
 */
import { useState } from 'react'

export default function Q2_7() {
  /* b. 氏名のstateの確認（Q2_7.tsx）
     氏名（name）の初期値と更新用関数を確認してください。
     詳細は、演習ガイドの演習2.7（手順 b〜e）のstateの定義表を参照してください。
     解説: 氏名欄の初期値は空文字列です。
   */
  const [name, setName] = useState('')
  /* c. 部署のstateの確認（Q2_7.tsx）
     部署（department）の初期値と更新用関数を確認してください。
     解説: 部署の初期値は、選択肢の「未設定」に対応します。
   */
  const [department, setDepartment] = useState('未設定')
  /* d. 勤務先のstateの確認（Q2_7.tsx）
     勤務先（workLocation）の初期値と更新用関数を確認してください。
     解説: 勤務先の初期値で、最初に選択されるラジオボタンが決まります。
   */
  const [workLocation, setWorkLocation] = useState('新宿オフィス')
  /* e. Reactの経験の有無を管理するstateの確認（Q2_7.tsx）
     Reactの経験の有無（hasReactExperience）の初期値と更新用関数を確認してください。
     解説: 文字列で管理する3項目と、真偽値で管理するチェックボックスを区別します。
   */
  const [hasReactExperience, setHasReactExperience] = useState(false)

  const clearForm = () => {
    /* f. 氏名のクリア処理の確認（Q2_7.tsx）
       setName で氏名（name）を '' に戻すことを確認してください。
       解説: 氏名を空文字列に戻すと、入力欄が空になります。
     */
    setName('')
    /* g. 部署の初期化処理の確認（Q2_7.tsx）
       setDepartment で部署（department）を '未設定' に戻すことを確認してください。
       解説: 部署欄は「未設定」に戻ります。
     */
    setDepartment('未設定')
    /* h. 勤務先の初期化処理の確認（Q2_7.tsx）
       setWorkLocation で勤務先（workLocation）を '新宿オフィス' に戻すことを確認してください。
       解説: 勤務先の選択は「新宿オフィス」に戻ります。
     */
    setWorkLocation('新宿オフィス')
    /* i. Reactの経験の有無の初期化処理の確認（Q2_7.tsx）
       setHasReactExperience でReactの経験の有無（hasReactExperience）を false に戻すことを確認してください。
       解説: stateを初期値に戻すことで、valueとcheckedを通じて入力欄も初期状態に戻ります。
     */
    setHasReactExperience(false)
  }

  return (
    <main className="container mt-4">
      <h1>社員登録</h1>
      <div className="mb-3">
        <label htmlFor="employeeName" className="form-label">氏名</label>
        {/* j. 氏名入力欄との連動（Q2_7.tsx）
            氏名入力欄の <input> に value と onChange を指定してください。
            value に氏名（name）の値を設定し、
            入力時にはイベントオブジェクトの target.value から取得した値で氏名（name）を更新してください。
            解説: 入力値はイベントオブジェクトのtarget.valueから取得し、stateを更新します。
        */}
        <input
          id="employeeName"
          type="text"
          className="form-control"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="mb-3">
        <label htmlFor="department" className="form-label">部署</label>
        {/* k. 部署選択欄との連動（Q2_7.tsx）
            部署の <select> に value と onChange を指定してください。
            value に部署（department）の値を設定し、
            選択時にはイベントオブジェクトの target.value から取得した値で部署（department）を更新してください。
            解説: valueで選択状態を制御し、target.valueで選択した部署を取得します。
        */}
        <select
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
        {/* l. 勤務先のラジオボタンとの連動（Q2_7.tsx）
            2つのラジオボタンの checked と onChange を指定してください。
            勤務先（workLocation）が、各ラジオボタンの value（'新宿オフィス' または '在宅勤務'）と
            一致するときだけチェックされるようにしてください。
            選択時にはイベントオブジェクトの target.value から
            取得した値で勤務先（workLocation）を更新してください。
            解説: 同じstateと各選択肢のvalueを比較してcheckedを決定します。変更時はtarget.valueを使います。
        */}
        <div className="form-check form-check-inline">
          <input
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
        {/* m. チェックボックスとの連動（Q2_7.tsx）
            ［Reactの経験あり］の <input> の checked に
            Reactの経験の有無（hasReactExperience）の値を指定してください。
            onChange で、イベントオブジェクトの target.checked から取得した真偽値を使って
            Reactの経験の有無（hasReactExperience）を更新してください。
            解説: チェックボックスの状態はtarget.checkedから真偽値として取得します。
        */}
        <input
          id="hasReactExperience"
          type="checkbox"
          className="form-check-input"
          checked={hasReactExperience}
          onChange={(e) => setHasReactExperience(e.target.checked)}
        />
        <label htmlFor="hasReactExperience" className="form-check-label">Reactの経験あり</label>
      </div>
      {/* n. ［入力をクリア］ボタンの確認（Q2_7.tsx）
          ［入力をクリア］の onClick に、
          入力内容を初期値に戻す関数（clearForm）が指定されていることを確認してください。
          解説: ボタンをクリックすると、clearForm が4つのstateを初期値に戻します。
      */}
      <button
        type="button"
        className="btn btn-secondary mb-3"
        onClick={clearForm}
      >入力をクリア</button>
      <h2 className="h5">入力内容の確認</h2>
      {/* o. 確認欄の表示（Q2_7.tsx）
          「入力内容の確認」の下にある4つの <p> 要素に、以下の内容を表示してください。
          1. 氏名（name）をJSXの式で表示してください。
             空文字列 '' の場合は、論理OR演算子（||）を使って '未入力' と表示してください。
          2. 部署（department）の値をJSXの式で表示してください。
          3. 勤務先（workLocation）の値をJSXの式で表示してください。
          さらに、その <p> の className に三項演算子を使い、
          勤務先（workLocation）が '新宿オフィス' の場合は 'text-primary fw-bold'、
          '在宅勤務' の場合は 'text-danger fw-bold' を指定してください。
          4. Reactの経験の有無（hasReactExperience）を条件にした
             三項演算子で、true の場合は 'あり'、false の場合は 'なし' を表示してください。
          解説: 入力欄と確認欄は同じstateを使用します。
                空文字列の表示と、勤務先に応じた色・経験の文言を条件式で決定します。
      */}
      <p>氏名：{name || '未入力'}</p>
      <p>部署：{department}</p>
      <p
        className={workLocation === '新宿オフィス' ? 'text-primary fw-bold' : 'text-danger fw-bold'}
      >勤務先：{workLocation}</p>
      <p>Reactの経験：{hasReactExperience ? 'あり' : 'なし'}</p>
    </main>
  )
}
