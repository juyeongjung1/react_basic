:::: {#page-1 .source-page}

::: {#ex05-chapter-number .paragraph}
5
:::

::: {#ex05-chapter-title .heading}
第5章 REST API連携による検索機能の実装
:::

::: {#ex05-goals-title .heading}
演習の目標
:::

::: {#ex05-goal-1 .paragraph}
◼ Expressでサーバーを起動し、SQLiteのデータベースに接続できる
:::

::: {#ex05-goal-2 .paragraph}
◼ 全件検索の結果をREST APIから受け取り、社員一覧に表示できる
:::

::: {#ex05-goal-3 .paragraph}
◼ クエリパラメータで検索条件を渡し、氏名の一部で社員を検索できる
:::

::: {#ex05-goal-4 .paragraph}
◼ パスパラメータで社員番号を渡し、選択した社員の詳細を表示できる
:::

::::

:::: {#page-2 .source-page}

::: {#ex05-overview-title .heading}
[演習の概要]{.s001}
:::

::: {#ex05-overview .paragraph}
開発部の伊藤さんに電話をかけるため、社員管理システムで内線番号を調べます。氏名に「藤」を含む社員は2名います。検索結果から開発部の伊藤さんを選び、詳細画面で内線番号を確認できるようにしましょう。
:::

::: {#ex05-overview-data .paragraph}
第4章では、用意されたREST APIから社員情報を取得しました。この章では、SQLiteに保存した社員情報を検索するREST APIと、検索結果を表示するReactの画面を実装します。
:::

::: {#ex05-time-title .heading}
[予想所要時間]{.s001}
:::

::: {#ex05-time-51 .paragraph}
● 演習5.1　社員データベースに接続する　15分
:::

::: {#ex05-time-52 .paragraph}
● 演習5.2　社員を全件検索する　20分
:::

::: {#ex05-time-53 .paragraph}
● 演習5.3　氏名の一部で社員を検索する　30分
:::

::: {#ex05-time-54 .paragraph}
● 演習5.4　選択した社員の詳細を表示する　25分
:::

::: {#ex05-time-total .paragraph}
合計：約90分
:::

::: {#ex05-setup-title .heading}
[使用するプロジェクトと準備]{.s001}
:::

::: {#ex05-setup-folders .paragraph}
研修で使用しているワークスペースで、次の2つのフォルダーを確認してください。
:::

::: {#ex05-setup-api .paragraph}
● `ex5-api-question`　REST APIと社員データベース（演習5.1〜5.4）
:::

::: {#ex05-setup-react .paragraph}
● `ex5-question`　Reactの画面（演習5.2〜5.4）
:::

::: {#ex05-setup-stop .paragraph}
1．第4章の `ex4-api` や講義用のサーバーが起動中の場合は、対象のターミナルを選択し、［ターミナルの強制終了］をクリックして停止してください。
:::

::: {#ex05-setup-install .paragraph keep-next="1"}
2．VS Codeで `ex5-api-question` を右クリックし、［統合ターミナルで開く］を選択してください。パスの末尾が `ex5-api-question` であることを確認し、初回のみ次のコマンドを実行してください。
:::

::: {#ex05-setup-command .code}
```powershell
npm install
```
:::

::: {#ex05-setup-install-react .paragraph}
3．`ex5-question` でも同じ操作を行い、初回のみ `npm install` を実行してください。
:::

::: {#ex05-setup-switch .paragraph}
REST APIは演習ごとに切り替えます。どの演習もポート3001を使うため、同時に起動するAPIは1つです。Reactの開発サーバーは演習5.2で起動し、演習5.4が終わるまで起動したままにしてください。
:::

::: {#ex05-setup-start .paragraph}
起動するときは、［Npm スクリプト］で対象の `package.json` を展開し、指定されたスクリプトの［▷］を使います。起動できない場合は、そのフォルダーの統合ターミナルで `npm run` に続けてスクリプト名を入力してください。例えば、演習5.2のAPIは `npm run dev:5.2`、Reactは `npm run dev` です。
:::

::: {#ex05-setup-watch .paragraph}
APIはnodemonで起動します。`.cjs` ファイルを保存すると自動的に再起動するので、起動メッセージが表示されてから画面を確認してください。
:::

::: {#ex05-setup-steps .paragraph}
各演習には必要なファイルを用意しています。前の演習のファイルをコピーする必要はありません。演習5.2以降は、データの流れに沿ってReact側とAPI側のファイルを行き来します。フォルダー名と演習番号を確かめ、各手順と同じ記号（a.、b.、c. …）のコメントを探してください。見出しの行番号は、配布時の問題版で指示コメントが始まる行を示します。
:::

::::

:::: {#page-3 .source-page}

::: {#ex05-51-title .heading}
[演習 5.1. 社員データベースに接続する]{.s001}
:::

::: {#ex05-51-task .paragraph}
SQLiteに保存されている社員情報を確認し、Expressで作成したアプリケーションから社員データベースを開きます。社員情報を検索する処理は演習5.2から実装します。
:::

::: {#ex05-51-target .exercise-target}
**修正対象ファイル**

`ex5-api-question/server.cjs`
:::

::: {#ex05-51-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト5.1節

`ch05-api/server.cjs`

ExpressとDatabaseSyncの読み込み、データベースへの接続、サーバーの起動方法を確認してください。
:::

::: {#ex05-51-prep-title .heading level="minor" keep-next="1"}
演習の準備
:::

::: {#ex05-51-db .paragraph}
VS Codeで `ex5-api-question/db/employees.db` を開き、テキスト5.1節で使用したSQLite3 Editorで `employees` テーブルを選択してください。別のエディターで開いた場合はファイルを右クリックし、［ファイルを開くアプリケーションの選択...］から［SQLite3 Editor］を選択します。
:::

::: {#ex05-51-fields .paragraph keep-next="1"}
各列の意味と、登録されている4名の社員情報を次の表で確認してください。データの変更やSQLファイルの実行は不要です。
:::

::: {#ex05-51-columns .table column-widths="24 55 21"}
| 列名 | 意味 | SQLiteの型 |
| --- | --- | --- |
| `id` | 社員番号（主キー） | `INTEGER` |
| `name` | 氏名 | `TEXT` |
| `department` | 部署 | `TEXT` |
| `isAtDesk` | 在席状況（`1` は在席中、`0` は離席中） | `INTEGER` |
| `extension` | 内線番号 | `TEXT` |
:::

::: {#ex05-51-data .table column-widths="16 21 23 20 20"}
| 社員番号（`id`） | 氏名（`name`） | 部署（`department`） | 在席状況（`isAtDesk`） | 内線番号（`extension`） |
| --- | --- | --- | --- | --- |
| `101` | `'田中 太郎'` | `'開発部'` | `1` | `'2101'` |
| `102` | `'鈴木 花子'` | `'総務部'` | `0` | `'1201'` |
| `103` | `'佐藤 健一'` | `'営業部'` | `1` | `'3101'` |
| `104` | `'伊藤 美咲'` | `'開発部'` | `0` | `'2102'` |
:::

::: {#ex05-51-values .paragraph}
表では文字列をシングルクォーテーションで囲んでいます。第4章では在席状況を `true` と `false` で表しました。この章では、APIもReactもデータベースと同じ数値の `1` と `0` を使います。
:::

::: {#ex05-51-commonjs .paragraph}
React側では `import` を使います。今回のAPI側ではCommonJS形式の `.cjs` ファイルを使うため、モジュールを `require()` で読み込みます。
:::

::: {#ex05-51-steps-title .heading level="minor" keep-next="1"}
作業手順
:::

::: {#ex05-51-step-a .paragraph keep-lines="true"}
**a. Expressの読み込み（server.cjs 3行目付近）**<br>
コメント a の直後で、`require()` を使ってパッケージ `'express'` を読み込み、戻り値を定数 `express` に格納してください。
:::

::: {#ex05-51-step-b .paragraph keep-lines="true"}
**b. DatabaseSyncの読み込み（server.cjs 7行目付近）**<br>
コメント b の直後で、`require()` を使ってNode.jsの標準モジュール `'node:sqlite'` を読み込んでください。分割代入を使い、データベースを操作するクラス（`DatabaseSync`）を同名の定数として取り出してください。
:::

::: {#ex05-51-step-c .paragraph keep-lines="true"}
**c. アプリケーションの作成（server.cjs 12行目付近）**<br>
コメント c の直後で、手順 a で読み込んだ関数（`express`）を引数なしで呼び出し、戻り値を定数 `app` に格納してください。
:::

::: {#ex05-51-step-d .paragraph keep-lines="true"}
**d. 社員データベースへの接続（server.cjs 16行目付近）**<br>
コメント d の直後で、`new` を使って `DatabaseSync` のインスタンスを作成し、定数 `db` に格納してください。第1引数には、社員情報を保存したファイルのパス `'./db/employees.db'` を指定してください。
:::

::: {#ex05-51-step-e .paragraph keep-lines="true"}
**e. サーバーの起動設定（server.cjs 21行目付近）**<br>
コメント e の下で、`app.listen()` を囲むブロックコメントの開始行と終了行だけを削除してください。ポート番号 `3001` とホスト名 `'127.0.0.1'` はそのまま使います。
:::

::: {#ex05-51-check-title .heading level="minor" keep-next="1"}
動作確認
:::

::: {#ex05-51-check-code .paragraph keep-next="1"}
手順 d で `DatabaseSync` に渡したパスが `'./db/employees.db'` で、作成したインスタンスを `db` に格納していることを確認してください。
:::

::: {#ex05-51-check .paragraph keep-next="1"}
`server.cjs` を保存し、［Npm スクリプト］で `ex5-api-question` の **`dev:5.1`** の［▷］をクリックしてください。ターミナルに次のメッセージが表示されることを確認してください。このメッセージはサーバーの起動を示します。
:::

::: {#ex05-51-output .code example="true"}
```text
REST API: http://127.0.0.1:3001
```
:::

![起動設定を有効にする前と有効にした後のターミナル](assets/ex05-51-comparison.png){#ex05-51-comparison}

::: {#ex05-51-finish .paragraph}
起動メッセージを確認したら、APIのターミナルで［ターミナルの強制終了］をクリックしてください。
:::

::::

:::: {#page-4 .source-page}

::: {#ex05-52-title .heading}
[演習 5.2. 社員を全件検索する]{.s001}
:::

::: {#ex05-52-task .paragraph}
社員一覧画面を開くと、4名の社員情報が社員番号の小さい順に表示されるようにします。まずReactから検索を依頼し、次にREST APIで検索結果を返し、最後にReactで一覧を更新します。
:::

::: {#ex05-52-target .exercise-target}
**修正対象ファイル**

`ex5-question/src/questions/question5_2/pages/EmployeeListPage.tsx`

`ex5-api-question/server5_2.cjs`
:::

::: {#ex05-52-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト5.2節

`ch05-basic/src/samples/sample5_2/pages/ProductListPage.tsx`

`ch05-api/server5_2.cjs`

画面表示時にGETリクエストを送信する処理、全件を検索するSQL文、検索結果を配列で返して画面に表示する処理を確認してください。
:::

::: {#ex05-52-prep-title .heading level="minor" keep-next="1"}
演習の準備
:::

::: {#ex05-52-launch .paragraph}
起動中の演習用REST APIがあれば停止してください。［Npm スクリプト］で `ex5-api-question` の **`dev:5.2`** の［▷］をクリックしてください。
:::

::: {#ex05-52-vite .paragraph}
APIの起動後、［Npm スクリプト］で `ex5-question` の **`dev`** の［▷］をクリックしてください。別のターミナルでViteが起動します。`Local` に表示されたURLをブラウザーで開いてください。
:::

::: {#ex05-52-before .paragraph}
演習選択メニューから［5.2 社員を全件検索する］を選択してください。修正前は表示件数が0件で、表には見出しだけが表示されます。
:::

::: {#ex05-52-proxy .paragraph}
Viteは、パスが `/api` で始まるリクエストを演習用REST APIに転送します。Reactのコードにはホスト名やポート番号を付けません。
:::

::: {#ex05-52-steps-title .heading level="minor" keep-next="1"}
作業手順
:::

::: {#ex05-52-step-a .paragraph keep-lines="true"}
**a. 画面表示時の処理の確認（EmployeeListPage.tsx 37行目付近）**<br>
画面表示時に、`useEffect` から社員一覧を取得する関数（`loadEmployees`）を呼び出すことを確認してください。
:::

::: {#ex05-52-step-b .paragraph keep-lines="true"}
**b. 社員一覧の取得（EmployeeListPage.tsx 19行目付近）**<br>
非同期関数（`loadEmployees`）の `try` ブロック内、コメント b の直後で、`axios.get()` を使ってGETリクエストを送信してください。型引数には社員情報の配列の型（`Employee[]`）、第1引数には `'/api/employees'` を指定し、`await` で受け取ったレスポンスを定数 `response` に格納してください。
:::

::: {#ex05-52-step-c .paragraph keep-lines="true"}
**c. リクエストを受け付けるパスの確認（server5_2.cjs 9行目付近）**<br>
`app.get()` の第1引数が、手順 b の送信先と同じ `'/api/employees'` であることを確認してください。
:::

::: {#ex05-52-step-d .paragraph keep-lines="true"}
**d. 全件を検索するSQL文の作成（server5_2.cjs 14行目付近）**<br>
定数 `sql` に代入している空文字列 `''` を、`employees` テーブルから全社員の社員番号（`id`）、氏名（`name`）、部署（`department`）、在席状況（`isAtDesk`）の4列を取得するSQL文に置き換えてください。`ORDER BY` を使って社員番号の昇順に並べてください。内線番号は詳細画面で取得します。
:::

::: {#ex05-52-step-e .paragraph keep-lines="true"}
**e. 検索結果の取得（server5_2.cjs 21行目付近）**<br>
定数 `rows` に代入している空配列 `[]` を、手順 d のSQL文を実行して全行を取得する処理に置き換えてください。`db.prepare()` に `sql` を渡し、戻り値の `all()` を引数なしで呼び出してください。
:::

::: {#ex05-52-step-f .paragraph keep-lines="true"}
**f. 検索結果の返却（server5_2.cjs 27行目付近）**<br>
`res.json()` の引数の空配列 `[]` を、手順 e で取得した社員情報の配列（`rows`）に置き換えてください。
:::

::: {#ex05-52-step-g .paragraph keep-lines="true"}
**g. 社員一覧の更新（EmployeeListPage.tsx 25行目付近）**<br>
`loadEmployees` のコメント g の直後で、手順 f でAPIが返した社員情報の配列（`response.data`）を更新用関数（`setEmployees`）に渡してください。
:::

::: {#ex05-52-step-h .paragraph keep-lines="true"}
**h. 表に表示するデータの確認（EmployeeListPage.tsx 61行目付近）**<br>
手順 g で更新した社員情報の配列（`employees`）を、`<tbody>` 内の `employees.map()` で1名ずつ表示していることを確認してください。
:::

::: {#ex05-52-check-title .heading level="minor" keep-next="1"}
動作確認
:::

::: {#ex05-52-check-json .paragraph}
1．両方のファイルを保存し、APIのターミナルに起動メッセージが表示されたら、ブラウザーの別のタブで `http://127.0.0.1:3001/api/employees` を開いてください。社員番号101〜104の4件が順に返り、内線番号（`extension`）が含まれていないことを確認してください。
:::

::: {#ex05-52-check-ui .paragraph keep-next="1"}
2．社員一覧のタブに戻って再読み込みしてください。表示件数が4件になり、社員番号が101、102、103、104の順に並ぶことを確認してください。
:::

![社員一覧画面を開いたときの表示件数と社員情報](assets/ex05-52-comparison.png){#ex05-52-comparison}

::: {#ex05-52-check-status .paragraph}
田中さんと佐藤さんは「在席中」、鈴木さんと伊藤さんは「離席中」と表示されます。演習5.1の表の在席状況と照らし合わせてください。
:::

::::

:::: {#page-5 .source-page}

::: {#ex05-53-title .heading}
[演習 5.3. 氏名の一部で社員を検索する]{.s001}
:::

::: {#ex05-53-task .paragraph}
氏名の一部を指定して社員を検索します。例えば「藤」と入力した場合は、佐藤さんと伊藤さんの2名が該当します。［すべて表示］をクリックすると、入力欄が空になり、全社員が再び表示されるようにしてください。
:::

::: {#ex05-53-target .exercise-target}
**修正対象ファイル**

`ex5-question/src/questions/question5_3/pages/EmployeeListPage.tsx`

`ex5-api-question/server5_3.cjs`
:::

::: {#ex05-53-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト5.3節

`ch05-basic/src/samples/sample5_3/pages/ProductListPage.tsx`

`ch05-api/server5_3.cjs`

入力値を検索用の関数に渡す方法、Axiosのparams、クエリパラメータの取得、キーワードの有無によるSQL文の切り替えを確認してください。
:::

::: {#ex05-53-prep-title .heading level="minor" keep-next="1"}
演習の準備
:::

::: {#ex05-53-launch .paragraph}
前の演習のREST APIが起動中の場合は、APIのターミナルで［ターミナルの強制終了］をクリックしてください。［Npm スクリプト］で `ex5-api-question` の **`dev:5.3`** の［▷］をクリックしてください。Reactの開発サーバーは停止しません。起動していない場合は、`ex5-question` の `dev` を実行し、`Local` に表示されたURLを開いてください。
:::

::: {#ex05-53-before .paragraph}
演習選択メニューから［5.3 氏名の一部で社員を検索する］を選択してください。4名が表示されたら、［氏名］欄に「藤」と入力し、［検索］をクリックしてください。修正前は4名のままです。
:::

::: {#ex05-53-initial .paragraph}
初めて画面を開いたときは、`useEffect` から `loadEmployees` に空文字列 `''` を渡して全件を検索する処理を用意しています。
:::

::: {#ex05-53-steps-title .heading level="minor" keep-next="1"}
作業手順
:::

::: {#ex05-53-step-a .paragraph keep-lines="true"}
**a. 検索条件の確認（EmployeeListPage.tsx 57行目付近）**<br>
［氏名］欄の入力内容が、キーワードを管理するstate（`keyword`）に反映されることを確認してください。
:::

::: {#ex05-53-step-b .paragraph keep-lines="true"}
**b. 検索ボタンの設定（EmployeeListPage.tsx 63行目付近）**<br>
［検索］ボタンの開始タグを閉じる `>` より前に `onClick` を追加してください。引数のないアロー関数を指定し、クリックしたときに社員を検索する関数（`loadEmployees`）に入力値（`keyword`）を渡してください。
:::

::: {#ex05-53-step-c .paragraph keep-lines="true"}
**c. キーワードの送信（EmployeeListPage.tsx 21行目付近）**<br>
`loadEmployees` 内の `axios.get()` に第2引数を追加してください。第1引数は `'/api/employees'` のままにし、GETリクエストのクエリパラメータとして検索条件を送信します。第2引数には、`params` プロパティを持つオブジェクトを指定してください。`params` の中で、`keyword` に関数の引数（`searchKeyword`）の値を設定してください。
:::

::: {#ex05-53-step-d .paragraph keep-lines="true"}
**d. キーワードの受け取り（server5_3.cjs 11行目付近）**<br>
定数 `keyword` に代入している空文字列 `''` を、`req.query` からクエリパラメータ `keyword` の値を取得する式に置き換えてください。`||` を使い、キーワードが指定されていない場合は空文字列 `''` を使ってください。
:::

::: {#ex05-53-step-e .paragraph keep-lines="true"}
**e. 全件を検索する条件の確認（server5_3.cjs 18行目付近）**<br>
`keyword` が空文字列 `''` の場合に、演習5.2と同じ全件検索を行うことを確認してください。
:::

::: {#ex05-53-step-f .paragraph keep-lines="true"}
**f. 氏名で絞り込むSQL文の作成（server5_3.cjs 25行目付近）**<br>
`else` ブロック内のSQL文に、氏名（`name`）がキーワードを含む行を検索する条件を追加してください。`ORDER BY` の前に `WHERE` 句を追加し、`LIKE` とプレースホルダー `?` を使ってください。取得する列と並び順は変えません。
:::

::: {#ex05-53-step-g .paragraph keep-lines="true"}
**g. 部分一致での検索（server5_3.cjs 31行目付近）**<br>
`else` ブロック内の `all()` の引数に、キーワード（`keyword`）の前後に文字列 `'%'` を付けた値を指定してください。検索結果は既存の変数 `rows` に代入します。
:::

::: {#ex05-53-step-h .paragraph keep-lines="true"}
**h. 検索結果の返却の確認（server5_3.cjs 38行目付近）**<br>
どちらの分岐でも、検索結果を格納した配列（`rows`）を分岐の後で `res.json()` に渡していることを確認してください。
:::

::: {#ex05-53-step-i .paragraph keep-lines="true"}
**i. 検索結果の反映の確認（EmployeeListPage.tsx 29行目付近）**<br>
`loadEmployees` 内で、APIから受け取った検索結果（`response.data`）を `setEmployees` に渡していることを確認してください。
:::

::: {#ex05-53-step-j .paragraph keep-lines="true"}
**j. 全社員を再表示する関数（handleShowAll）の作成<br>（EmployeeListPage.tsx 41行目付近）**<br>
`loadEmployees` の定義の後、コメント j の直後に、検索条件を解除して全社員を表示する引数のない関数（`handleShowAll`）を作成してください。<br>
1. 更新用関数（`setKeyword`）に空文字列 `''` を渡し、［氏名］欄を空にしてください。<br>
2. 続けて、検索を行う関数（`loadEmployees`）に空文字列 `''` を直接渡し、全件を検索してください。
:::

::: {#ex05-53-step-k .paragraph keep-lines="true"}
**k. すべて表示ボタンの設定（EmployeeListPage.tsx 71行目付近）**<br>
［すべて表示］ボタンの開始タグを閉じる `>` より前に `onClick` を追加し、手順 j の関数（`handleShowAll`）を指定してください。
:::

::: {#ex05-53-check-title .heading level="minor" keep-next="1"}
動作確認
:::

::: {#ex05-53-check .paragraph keep-next="1"}
両方のファイルを保存し、APIの再起動後に社員一覧を再読み込みしてください。4名が表示されたら［氏名］欄に「藤」と入力します。入力しただけでは4件のままで、［検索］をクリックすると佐藤 健一さんと伊藤 美咲さんの2件に絞り込まれることを確認してください。
:::

![「藤」と入力して［検索］をクリックした結果](assets/ex05-53-comparison.png){#ex05-53-comparison}

::: {#ex05-53-check-next .paragraph keep-next="1"}
続けて、次の表の上から順に操作してください。新しい氏名を入力するときは、前の文字を消してから入力してください。
:::

::: {#ex05-53-check-table .table column-widths="39 15 46"}
| 操作 | 表示件数 | 社員一覧と入力欄の状態 |
| --- | --- | --- |
| 「田中」に変更して［検索］ | 1件 | 社員番号101の田中 太郎さんだけが表示される。 |
| 「山田」に変更して［検索］ | 0件 | 表の見出しだけが残り、エラーメッセージは表示されない。 |
| 「山田」を残して［すべて表示］ | 4件 | 入力欄が空になり、社員番号101〜104の4名が表示される。 |
| 入力欄が空のまま［検索］ | 4件 | 全社員が引き続き表示される。 |
:::

![検索結果が1件、0件になった後に全社員を再表示する操作](assets/ex05-53-states.png){#ex05-53-states}

::: {#ex05-53-no-query .paragraph keep-lines="true"}
最後に、演習5.3のAPIを起動したまま、別のタブで `http://127.0.0.1:3001/api/employees` を開いてください。検索条件（`keyword`）をURLに付けない場合も、4名分の社員情報が返ることを確認してください。
:::

::::

:::: {#page-6 .source-page}

::: {#ex05-54-title .heading}
[演習 5.4. 選択した社員の詳細を表示する]{.s001}
:::

::: {#ex05-54-task .paragraph}
社員一覧で［詳細］をクリックすると、選択した社員の情報を1名分だけ取得し、一覧にはない内線番号も表示できるようにします。
:::

::: {#ex05-54-target .exercise-target}
**修正対象ファイル**

`ex5-question/src/questions/question5_4/pages/EmployeeDetailPage.tsx`

`ex5-api-question/server5_4.cjs`
:::

::: {#ex05-54-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト5.4節

`ch05-basic/src/samples/sample5_4/components/ProductCard.tsx`

`ch05-basic/src/samples/sample5_4/pages/ProductDetailPage.tsx`

`ch05-api/server5_4.cjs`

詳細画面へのリンク、URLパラメータを使ったデータの取得、商品番号で1件を検索する処理を確認してください。
:::

::: {#ex05-54-prep-title .heading level="minor" keep-next="1"}
演習の準備
:::

::: {#ex05-54-launch .paragraph}
前の演習のREST APIが起動中の場合は、APIのターミナルで［ターミナルの強制終了］をクリックしてください。［Npm スクリプト］で `ex5-api-question` の **`dev:5.4`** の［▷］をクリックしてください。Reactの開発サーバーは停止しません。起動していない場合は、`ex5-question` の `dev` を実行し、`Local` に表示されたURLを開いてください。
:::

::: {#ex05-54-before .paragraph}
演習選択メニューから［5.4 選択した社員の詳細を表示する］を選択してください。［氏名］欄に「藤」と入力して［検索］をクリックし、開発部の伊藤 美咲さんの［詳細］をクリックしてください。修正前は「社員詳細」の見出しと［社員一覧へ戻る］だけが表示されます。
:::

::: {#ex05-54-flow .paragraph}
社員番号は、一覧から詳細画面に移動するときと、詳細画面からAPIに問い合わせるときの両方で使います。社員1名分の情報は `EmployeeDetail` 型で扱い、一覧の4項目に内線番号（`extension`、`string` 型）を加えます。
:::

::: {#ex05-54-only .paragraph}
手順 a で開く次のファイルは確認用です。リンクの設定は変更しません。
:::

::: {#ex05-54-ref-path .paragraph}
`ex5-question/src/questions/question5_4/pages/EmployeeListPage.tsx`
:::

::: {#ex05-54-steps-title .heading level="minor" keep-next="1"}
作業手順
:::

::: {#ex05-54-step-a .paragraph keep-lines="true"}
**a. 詳細画面へのリンクの確認（EmployeeListPage.tsx 83行目付近）**<br>
［詳細］の `Link` の `to` に、選択した社員の番号（`employee.id`）を含むパスが指定されていることを確認してください。社員番号104の場合は `'/exercise-5-4/employees/104'` です。
:::

::: {#ex05-54-step-b .paragraph keep-lines="true"}
**b. 画面のURLから取得する社員番号の確認（EmployeeDetailPage.tsx 16行目付近）**<br>
`useParams()` の戻り値から、URLパラメータの社員番号（`id`）を取り出していることを確認してください。
:::

::: {#ex05-54-step-c .paragraph keep-lines="true"}
**c. 社員1名分の情報を管理するstateの確認（EmployeeDetailPage.tsx 20行目付近）**<br>
社員情報を取得する前の `employee` の初期値が `null` であることを確認してください。
:::

::: {#ex05-54-step-d .paragraph keep-lines="true"}
**d. 社員番号に応じた詳細検索の実行（EmployeeDetailPage.tsx 50行目付近）**<br>
非同期関数（`loadEmployee`）の定義の後、`return` の前にあるコメント d の直後に `useEffect` を記述してください。<br>
1. 第1引数には引数のないアロー関数を指定し、社員番号（`id`）が `undefined` でない場合に限り、`loadEmployee` に `id` を渡して呼び出してください。<br>
2. 第2引数には、`id` を要素とする配列を指定してください。
:::

::: {#ex05-54-step-e .paragraph keep-lines="true"}
**e. 社員1名分の情報の取得（EmployeeDetailPage.tsx 30行目付近）**<br>
`loadEmployee` の `try` ブロック内、コメント e の直後で、`axios.get()` を使ってGETリクエストを送信してください。型引数には社員1名分の型（`EmployeeDetail`）を指定してください。<br>
第1引数には、`'/api/employees/'` の末尾に社員番号（`employeeId`）を付けたパスを指定します。テンプレートリテラルを使ってください。社員番号104なら `'/api/employees/104'` です。<br>
`await` で受け取ったレスポンスを定数 `response` に格納してください。
:::

::: {#ex05-54-step-f .paragraph keep-lines="true"}
**f. 詳細検索の受付先の確認（server5_4.cjs 27行目付近）**<br>
2つ目の `app.get()` の第1引数が `'/api/employees/:id'` であることを確認してください。以降のAPI側の作業は、この詳細検索の処理内で行います。
:::

::: {#ex05-54-step-g .paragraph keep-lines="true"}
**g. パスパラメータの取得（server5_4.cjs 33行目付近）**<br>
定数 `id` に代入している空文字列 `''` を、`req.params` からパスパラメータ `id` の値を取得する式に置き換えてください。
:::

::: {#ex05-54-step-h .paragraph keep-lines="true"}
**h. 社員番号を指定するSQL文の作成（server5_4.cjs 38行目付近）**<br>
定数 `sql` に代入しているSQL文に、社員番号（`id`）が指定された値と等しい行だけを取得する `WHERE` 句を追加してください。検索値にはプレースホルダー `?` を使い、内線番号を含む全列を取得してください。
:::

::: {#ex05-54-step-i .paragraph keep-lines="true"}
**i. 社員1名分の検索結果の取得（server5_4.cjs 44行目付近）**<br>
定数 `row` に代入している `undefined` を、手順 h のSQL文を実行して1行を取得する処理に置き換えてください。`db.prepare()` に `sql` を渡し、戻り値の `get()` に手順 g の社員番号（`id`）を渡してください。
:::

::: {#ex05-54-step-j .paragraph keep-lines="true"}
**j. 該当する社員がいない場合の処理の確認（server5_4.cjs 50行目付近）**<br>
検索結果（`row`）が `undefined` の場合は、社員が見つからなかったことを伝える応答を返し、`return` で処理を終了していることを確認してください。
:::

::: {#ex05-54-step-k .paragraph keep-lines="true"}
**k. 社員1名分の情報の返却（server5_4.cjs 58行目付近）**<br>
手順 j の `if` 文の後にある `res.json()` の引数を、仮の値 `null` から手順 i で取得した社員情報（`row`）に置き換えてください。
:::

::: {#ex05-54-step-l .paragraph keep-lines="true"}
**l. 詳細画面の更新（EmployeeDetailPage.tsx 39行目付近）**<br>
`loadEmployee` のコメント l の直後で、手順 k でAPIが返した社員情報（`response.data`）を更新用関数（`setEmployee`）に渡してください。
:::

::: {#ex05-54-step-m .paragraph keep-lines="true"}
**m. 内線番号の表示（EmployeeDetailPage.tsx 79行目付近）**<br>
「内線番号」の直後にある `<dd>` 要素の仮の文字列 `'未設定'` を、取得した社員の内線番号（`employee.extension`）を表示するJSXの式に置き換えてください。
:::

::: {#ex05-54-check-title .heading level="minor" keep-next="1"}
動作確認
:::

::: {#ex05-54-check-code .paragraph keep-next="1"}
手順 d の `useEffect` の第2引数が、社員番号（`id`）を要素とする配列になっていることをコードで確認してください。
:::

::: {#ex05-54-check .paragraph keep-next="1"}
1．修正したファイルを保存し、APIの再起動後に［社員一覧へ戻る］をクリックしてください。［氏名］欄に「藤」と入力して［検索］をクリックし、開発部の伊藤 美咲さんの［詳細］をクリックします。社員番号104、部署「開発部」、在席状況「離席中」、内線番号「2102」が表示されることを確認してください。
:::

![伊藤 美咲さんの［詳細］をクリックしたときの社員詳細画面](assets/ex05-54-comparison.png){#ex05-54-comparison}

::: {#ex05-54-check-second .paragraph keep-next="1"}
2．［社員一覧へ戻る］をクリックし、入力欄が空で4名が表示されることを確認してください。次に、営業部の佐藤 健一さんの［詳細］をクリックします。社員番号103、部署「営業部」、在席状況「在席中」、内線番号「3101」に変わることを確認してください。
:::

![社員一覧に戻り、別の社員を選択したときの表示](assets/ex05-54-states.png){#ex05-54-states}

::: {#ex05-54-finish .paragraph}
確認が終わったら、`ex5-api-question` と `ex5-question` のターミナルで、それぞれ［ターミナルの強制終了］をクリックしてください。
:::

::::
