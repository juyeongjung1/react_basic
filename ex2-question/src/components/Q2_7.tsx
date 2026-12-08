/* 演習 2.7. 社員登録フォームと入力内容の確認欄を作る */

/* a. Hookの読み込み
   Reactから useState をインポートしてください。 */

export default function Q2_7() {
  /* b. フォームのstateの定義
     次の4つのstateを定義してください。
     state名 / 更新用関数名 / 初期値
     name / setName / 空文字列
     department / setDepartment / 未設定
     workLocation / setWorkLocation / 新宿オフィス
     hasReactExperience / setHasReactExperience / false */

  /* g. 入力内容のクリア処理
     引数のない clearForm 関数を作成し、4つのstateをbの初期値に戻してください。［入力をクリア］の onClick にこの関数を指定してください。 */

  return (
    <main className="container mt-4">
      <h1>社員登録</h1>
      <div className="mb-3">
        <label htmlFor="employeeName" className="form-label">氏名</label>
        <input
          /* c. 氏名入力欄との連動
             氏名の input に value と onChange を指定し、入力値と name を連動させてください。 */
          id="employeeName"
          type="text"
          className="form-control"

        />
      </div>
      <div className="mb-3">
        <label htmlFor="department" className="form-label">部署</label>
        <select
          /* d. 部署選択欄との連動
             部署の select に value と onChange を指定し、選択値と department を連動させてください。 */
          id="department"
          className="form-select"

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
               2つのラジオボタンの checked と onChange を指定してください。workLocation がそれぞれの選択肢（新宿オフィス・在宅勤務）と一致するときだけチェックされるようにし、選択された値で workLocation を更新してください。 */
            id="office"
            type="radio"
            name="workLocation"
            value="新宿オフィス"
            className="form-check-input"

          />
          <label htmlFor="office" className="form-check-label">新宿オフィス</label>
        </div>
        <div className="form-check form-check-inline">
          <input
            /* e. 勤務先のラジオボタンとの連動
               2つのラジオボタンの checked と onChange を指定してください。workLocation がそれぞれの選択肢（新宿オフィス・在宅勤務）と一致するときだけチェックされるようにし、選択された値で workLocation を更新してください。 */
            id="remote"
            type="radio"
            name="workLocation"
            value="在宅勤務"
            className="form-check-input"

          />
          <label htmlFor="remote" className="form-check-label">在宅勤務</label>
        </div>
      </div>
      <div className="form-check mb-3">
        <input
          /* f. チェックボックスとの連動
             ［Reactの経験あり］の input に checked と onChange を指定し、チェックの有無と hasReactExperience を連動させてください。 */
          id="hasReactExperience"
          type="checkbox"
          className="form-check-input"

        />
        <label htmlFor="hasReactExperience" className="form-check-label">Reactの経験あり</label>
      </div>
      <button
        /* g. 入力内容のクリア処理
           引数のない clearForm 関数を作成し、4つのstateをbの初期値に戻してください。［入力をクリア］の onClick にこの関数を指定してください。 */
        type="button"
        className="btn btn-secondary mb-3"

      >入力をクリア</button>
      <h2
        /* h. 確認欄の表示
           氏名・部署・勤務先・Reactの経験を対応するstateから表示してください。氏名が空文字列の場合は「未入力」と表示し、Reactの経験は三項演算子で「あり」と「なし」を切り替えてください。勤務先の文字色には三項演算子を使用し、新宿オフィスは text-primary fw-bold、在宅勤務は text-danger fw-bold としてください。 */
        className="h5"
      >入力内容の確認</h2>
      <p>氏名：</p>
      <p>部署：</p>
      <p

      >勤務先：</p>
      <p>Reactの経験：</p>
    </main>
  )
}
