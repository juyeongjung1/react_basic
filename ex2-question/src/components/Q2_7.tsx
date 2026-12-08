// 演習 2.7. 社員登録フォームと確認欄を作る

// a. フォームのstateの定義
// Reactから useState をインポートし、次の3つのstateを定義してください。
// | state名 | 更新用関数名 | 初期値 |
// | --- | --- | --- |
// | name | setName | 空文字列 |
// | department | setDepartment | 「未設定」 |
// | hasReactExperience | setHasReactExperience | false |

export default function Q2_7() {
  // a. フォームのstateの定義
  // Reactから useState をインポートし、次の3つのstateを定義してください。
  // | state名 | 更新用関数名 | 初期値 |
  // | --- | --- | --- |
  // | name | setName | 空文字列 |
  // | department | setDepartment | 「未設定」 |
  // | hasReactExperience | setHasReactExperience | false |

  // e. 入力内容のクリア処理
  // 引数のない clearForm 関数を作成し、3つのstateをそれぞれaの初期値に戻してください。
  // ［入力をクリア］ボタンをクリックしたときに、この関数が実行されるようにしてください。

  return (
    <main className="container mt-4">
      <h1>社員登録</h1>

      <div className="mb-3">
        <label htmlFor="employeeName" className="form-label">氏名</label>
        <input
          /* b. 氏名入力
           * 氏名の input に value と onChange を設定し、入力欄と name を連動させてください。
           */
          id="employeeName"
          type="text"
          className="form-control"
        />
      </div>

      <div className="mb-3">
        <label htmlFor="department" className="form-label">部署</label>
        <select
          /* c. 部署選択
           * 部署の select に value と onChange を設定し、選択値と department を連動させてください。
           */
          id="department"
          className="form-select"
        >
          <option value="未設定">未設定</option>
          <option value="営業部">営業部</option>
          <option value="開発部">開発部</option>
          <option value="総務部">総務部</option>
        </select>
      </div>

      <div className="form-check mb-3">
        <input
          /* d. チェックボックス
           * Reactの経験を選ぶ input に checked と onChange を設定し、チェックの有無と hasReactExperience を連動させてください。
           */
          id="hasReactExperience"
          type="checkbox"
          className="form-check-input"
        />
        <label htmlFor="hasReactExperience" className="form-check-label">Reactの経験あり</label>
      </div>

      <button
        /* e. 入力内容のクリア処理
         * 引数のない clearForm 関数を作成し、3つのstateをそれぞれaの初期値に戻してください。
         * ［入力をクリア］ボタンをクリックしたときに、この関数が実行されるようにしてください。
         */
        type="button" className="btn btn-secondary mb-3"
      >
        入力をクリア
      </button>

      <h2
        /* f. 確認欄の表示
         * 氏名と部署を確認欄に表示してください。
         * 氏名が空文字列の場合は「未入力」と表示します。
         * Reactの経験は三項演算子で「あり」と「なし」を切り替えてください。
         */
        className="h5"
      >入力内容の確認</h2>
      <p>氏名：</p>
      <p>部署：</p>
      <p>Reactの経験：</p>
    </main>
  )
}
