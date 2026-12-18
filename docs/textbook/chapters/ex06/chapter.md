:::: {#page-1 .source-page}

::: {#ex06-chapter-number .paragraph}
6
:::

::: {#ex06-chapter-title .heading}
第6章 REST API連携による<br>登録・更新・削除機能の実装
:::

::: {#ex06-goals-title .heading}
演習の目標
:::

::: {#ex06-goal-1 .paragraph}
◼ フォームに入力した社員情報を<br>POSTリクエストで送信し、登録できる
:::

::: {#ex06-goal-2 .paragraph}
◼ 登録時に自動採番された社員番号を受け取り、画面に表示できる
:::

::: {#ex06-goal-3 .paragraph}
◼ 社員番号を指定し、PUTリクエストで社員情報を更新できる
:::

::: {#ex06-goal-4 .paragraph}
◼ 削除の確認ダイアログで［OK］を選んだ場合だけ、<br>DELETEリクエストを送信できる
:::

::::

:::: {#page-2 .source-page}

::: {#ex06-overview-title .heading}
[演習の概要]{.s001}
:::

::: {#ex06-overview .paragraph}
第5章では、社員の氏名から内線番号を調べられるようにしました。この章では、営業部に配属された山田 葵さんを社員管理システムに登録し、開発部への異動に合わせて部署や内線番号を変更します。最後に、演習で登録した山田さんのデータを削除します。
:::

::: {#ex06-overview-id .paragraph}
登録時に決まる社員番号は、部署や内線番号が変わっても同じです。氏名が同じ社員がいても、社員番号を使えば対象を1名に絞り込めます。
:::

::: {#ex06-time-title .heading}
[予想所要時間]{.s001}
:::

::: {#ex06-time-61 .paragraph}
● 演習6.1　社員を登録する　35分
:::

::: {#ex06-time-62 .paragraph}
● 演習6.2　社員情報を更新する　35分
:::

::: {#ex06-time-63 .paragraph}
● 演習6.3　登録した社員を削除する　20分
:::

::: {#ex06-time-total .paragraph}
合計：約90分
:::

::: {#ex06-setup-title .heading}
[使用するプロジェクトと準備]{.s001}
:::

::: {#ex06-setup-folders .paragraph}
第5章と同じく、Node.js 24系を使用します。研修で使用しているワークスペースで、次の2つのフォルダーを確認してください。
:::

::: {#ex06-setup-api .paragraph}
● `ex6-api-question`　REST APIと社員データベース
:::

::: {#ex06-setup-react .paragraph}
● `ex6-question`　Reactの画面
:::

::: {#ex06-setup-stop .paragraph}
1．第5章の `ex5-api-question` や講義で使用したサーバーが起動している場合は、該当するターミナルで［ターミナルの強制終了］をクリックしてください。
:::

::: {#ex06-setup-install .paragraph keep-next="1"}
2．VS Codeで `ex6-api-question` を右クリックし、［統合ターミナルで開く］を選択してください。パスの末尾が `ex6-api-question` であることを確認し、初回のみ次のコマンドを実行してください。
:::

::: {#ex06-setup-command .code}
```powershell
npm install
```
:::

::: {#ex06-setup-install-front .paragraph}
3．`ex6-question` も同様に統合ターミナルで開き、初回のみ `npm install` を実行してください。
:::

::: {#ex06-setup-run .paragraph}
［Npm スクリプト］で対象の `package.json` を展開し、各演習で指定されたスクリプトの［▷］をクリックして起動します。起動できない場合は、対象フォルダーのターミナルで `npm run` に続けてスクリプト名を指定します。演習6.1のAPIは `npm run dev:6.1`、Reactは `npm run dev` です。
:::

::: {#ex06-setup-switch .paragraph}
APIはポート3001を使用します。演習を切り替えるときは、前のAPIを停止してから次のAPIを起動してください。Reactの開発サーバーは共通です。途中から始める場合は、`ex6-question` の `dev` も起動し、`Local` に表示されたURLを開いてください。
:::

::: {#ex06-setup-watch .paragraph}
APIの `.cjs` ファイルを保存すると、nodemonがAPIを再起動します。ターミナルに起動メッセージが表示されてから動作を確認してください。
:::

::: {#ex06-setup-work .paragraph}
演習ごとにファイルを用意しています。前の演習のファイルをコピーする必要はありません。画面操作とデータの流れに沿って、React側とAPI側のファイルを行き来します。
:::

::: {#ex06-setup-lines .paragraph}
見出しの行番号は、配布時の問題版で指示コメントが始まる行です。編集して行番号が変わった場合は、ファイル名と手順の記号（a.、b.、c. …）を手掛かりにしてください。
:::

::: {#ex06-data-title .heading}
[演習で使用する社員情報]{.s001}
:::

::: {#ex06-data-db .paragraph}
演習6.1〜6.3では、`ex6-api-question/db/employees.db` を共通で使用します。第5章とは別のデータベースです。最初は社員番号101〜104の4名が登録されています。SQLファイルの実行やデータベースの初期化は不要です。
:::

::: {#ex06-data-only .paragraph}
**更新・削除するのは、自分が演習用に登録した社員だけです。** 登録完了のメッセージに表示された番号を控えてください。図では社員番号105を例にしています。実際に表示された番号が異なる場合は、その番号に読み替えてください。
:::

::::

:::: {#page-3 .source-page}

::: {#ex06-61-title .heading}
[演習 6.1. 社員を登録する]{.s001}
:::

::: {#ex06-61-task .paragraph}
社員登録画面で［登録］をクリックすると、入力した内容がデータベースに保存されるようにします。登録完了のメッセージに社員番号を表示し、［OK］をクリックすると社員一覧に戻るようにしてください。
:::

::: {#ex06-61-target .exercise-target}
**修正対象ファイル**

`ex6-question/src/questions/question6_1/pages/EmployeeRegisterPage.tsx`

`ex6-api-question/server6_1.cjs`
:::

::: {#ex06-61-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト6.1節

`ch06-basic/src/samples/sample6_1/pages/ProductRegisterPage.tsx`

`ch06-api/server6_1.cjs`

フォームの送信イベントを受け取る方法、POSTリクエストの送信、INSERT文の実行、採番された番号をReactに返す処理を確認してください。
:::

::: {#ex06-61-prep-title .heading level="minor" keep-next="1"}
演習の準備
:::

::: {#ex06-61-launch .paragraph}
［Npm スクリプト］で `ex6-api-question` の `dev:6.1` の［▷］をクリックしてください。APIを起動したまま、`ex6-question` の `dev` の［▷］をクリックし、別のターミナルに表示された `Local` のURLをブラウザーで開いてください。
:::

::: {#ex06-61-menu .paragraph}
演習選択メニューから［6.1 社員を登録する］を選択してください。
:::

::: {#ex06-61-before .paragraph keep-next="1"}
登録前の表示件数を確認し、［社員登録］をクリックしてください。次の内容を入力して［登録］をクリックします。修正前は登録画面のままで、社員は追加されません。
:::

::: {#ex06-61-testdata .table column-widths="33 67"}
| 項目 | 入力・選択する内容 |
| --- | --- |
| 氏名 | 山田 葵（姓と名の間は半角スペース） |
| 部署 | 営業部 |
| 在席状況 | 離席中 |
| 内線番号（4桁） | 3102 |
:::

::: {#ex06-61-form .paragraph}
氏名、部署、在席状況、内線番号は、フォームではすべて文字列として扱います。在席状況の選択肢の値は「在席中」が `'1'`、「離席中」が `'0'` です。
:::

::: {#ex06-61-steps-title .heading level="minor" keep-next="1"}
作業手順
:::

::: {#ex06-61-step-a .paragraph keep-lines="true"}
**a. FormEventのインポート（EmployeeRegisterPage.tsx 4行目付近）**<br>
コメント a の直後で、フォームの送信イベントの型（`FormEvent`）を `'react'` から型専用の名前付きインポートで読み込んでください。`import type` を使い、既存の `useState` のインポートは残してください。
:::

::: {#ex06-61-step-b .paragraph keep-lines="true"}
**b. 送信イベントの受け取り（EmployeeRegisterPage.tsx 20行目付近）**<br>
社員を登録する非同期関数（`handleRegister`）の丸括弧の中に、送信イベントを受け取る引数（`event`）を追加してください。型には `FormEvent<HTMLFormElement>` を指定してください。
:::

::: {#ex06-61-step-c .paragraph keep-lines="true"}
**c. フォームの標準動作の抑止（EmployeeRegisterPage.tsx 26行目付近）**<br>
`handleRegister` の先頭で、引数（`event`）の `preventDefault()` を呼び出してください。フォームの送信によるページの再読み込みを防ぎます。
:::

::: {#ex06-61-step-d .paragraph keep-lines="true"}
**d. 登録フォームの送信処理（EmployeeRegisterPage.tsx 68行目付近）**<br>
`<form>` の開始タグを閉じる `>` の前に `onSubmit` を追加し、社員を登録する関数（`handleRegister`）を指定してください。
:::

::: {#ex06-61-step-e .paragraph keep-lines="true"}
**e. 登録ボタンの設定（EmployeeRegisterPage.tsx 103行目付近）**<br>
［登録］ボタンの `type` 属性を `"button"` から `"submit"` に変更してください。
:::

::: {#ex06-61-step-f .paragraph keep-lines="true" keep-next="1"}
**f. 登録データの作成（EmployeeRegisterPage.tsx 33行目付近）**<br>
`handleRegister` に戻り、コメント f の直後に、4つの入力値をまとめたオブジェクトを作成し、定数 `newEmployee` に格納してください。次の表に従い、在席状況だけを `Number()` で数値に変換してください。社員番号はデータベースで自動採番します。
:::

::: {#ex06-61-register-data .table column-widths="23 17 17 43"}
| プロパティ名 | 意味 | 型 | 設定する値 |
| --- | --- | --- | --- |
| `name` | 氏名 | `string` | `name` の値 |
| `department` | 部署 | `string` | `department` の値 |
| `isAtDesk` | 在席状況 | `number` | `isAtDesk` を数値に変換した値 |
| `extension` | 内線番号 | `string` | `extension` の値 |
:::

::: {#ex06-61-step-g .paragraph keep-lines="true"}
**g. 登録データの送信（EmployeeRegisterPage.tsx 41行目付近）**<br>
`handleRegister` の `try` ブロック内で、`axios.post()` を使ってPOSTリクエストを送信してください。第1引数に `'/api/employees'`、第2引数に登録データ（`newEmployee`）を指定し、`await` で受け取ったレスポンスを定数 `response` に格納してください。
:::

::: {#ex06-61-step-h .paragraph keep-lines="true"}
**h. JSONデータの受け取りの準備（server6_1.cjs 9行目付近）**<br>
最初の `app.get()` より前のコメント h の直後に、`express.json()` の戻り値を `app.use()` に渡す処理を追加してください。
:::

::: {#ex06-61-step-i .paragraph keep-lines="true"}
**i. 登録先の確認（server6_1.cjs 47行目付近）**<br>
`app.post()` の第1引数に、手順 g と同じパス `'/api/employees'` が指定されていることを確認してください。
:::

::: {#ex06-61-step-j .paragraph keep-lines="true"}
**j. 登録データの取り出し（server6_1.cjs 52行目付近）**<br>
`app.post()` 内で、4つの定数に代入している仮の値を、`req.body` から手順 f の各プロパティの値を取り出す式に置き換えてください。`?.` を使い、それぞれ同名の定数に格納してください。
:::

::: {#ex06-61-step-k .paragraph keep-lines="true"}
**k. INSERT文の作成（server6_1.cjs 70行目付近）**<br>
定数 `sql` に代入している空文字列 `''` を、`employees` テーブルに1名分の社員情報を登録するINSERT文に置き換えてください。列は `name, department, isAtDesk, extension` の順に指定し、値の部分にはプレースホルダー `?` を4つ使ってください。
:::

::: {#ex06-61-step-l .paragraph keep-lines="true"}
**l. INSERT文の実行（server6_1.cjs 77行目付近）**<br>
`db.prepare(sql)` に続く `run()` に、手順 j の4つの値を手順 k の列と同じ順に渡してください。実行結果は定数 `result` に格納します。
:::

::: {#ex06-61-step-m .paragraph keep-lines="true"}
**m. 自動採番された社員番号の返却（server6_1.cjs 82行目付近）**<br>
`res.status(201)` に続く `json()` の引数を変更してください。空のオブジェクトに `id` プロパティを追加し、登録時に採番された社員番号（`result.lastInsertRowid`）を設定してください。
:::

::: {#ex06-61-step-n .paragraph keep-lines="true"}
**n. 登録した社員番号の表示（EmployeeRegisterPage.tsx 47行目付近）**<br>
`handleRegister` に戻り、手順 g の後に `alert()` を追加してください。「社員を登録しました。社員番号：」に、APIが返した社員番号（`response.data.id`）を続けて表示してください。
:::

::: {#ex06-61-step-o .paragraph keep-lines="true"}
**o. 登録後の画面遷移（EmployeeRegisterPage.tsx 52行目付近）**<br>
メッセージを閉じた後に社員一覧へ戻るよう、画面遷移用の関数（`navigate`）に `'/exercise-6-1/employees'` を渡してください。
:::

::: {#ex06-61-check-title .heading level="minor" keep-next="1"}
動作確認
:::

::: {#ex06-61-check .paragraph keep-next="1"}
1．両方のファイルを保存し、APIの再起動後に社員登録画面を再読み込みしてください。「演習の準備」の表と同じ内容を入力し、［登録］を1回クリックしてください。
:::

![同じ社員情報を入力して［登録］をクリックしたときの違い](assets/ex06-61-comparison.png){#ex06-61-comparison}

::: {#ex06-61-id .paragraph}
2．登録完了のメッセージに表示された社員番号を、［OK］をクリックする前に控えてください。この番号を演習6.2と演習6.3で使います。
:::

::: {#ex06-61-note .paragraph}
**演習用の社員番号　＿＿＿＿＿＿＿＿**
:::

::: {#ex06-61-list .paragraph keep-next="1"}
3．［OK］をクリックすると社員一覧に戻り、表示件数が1件増えます。初期状態から初めて登録した場合、社員番号は105、表示件数は5件です。
:::

![登録した社員を一覧で探し、社員詳細画面で内線番号を確認する操作](assets/ex06-61-states.png){#ex06-61-states}

::: {#ex06-61-detail .paragraph}
4．控えた社員番号の行で［詳細］をクリックしてください。山田 葵さんの部署が「営業部」、在席状況が「離席中」、内線番号が「3102」であることを確認してください。
:::

::::

:::: {#page-4 .source-page}

::: {#ex06-62-title .heading}
[演習 6.2. 社員情報を更新する]{.s001}
:::

::: {#ex06-62-task .paragraph}
山田 葵さんが営業部から開発部に異動しました。社員編集画面に現在の情報を表示し、変更内容を保存できるようにします。保存後は、同じ社員の詳細画面で変更した内容を確認します。
:::

::: {#ex06-62-target .exercise-target}
**修正対象ファイル**

`ex6-question/src/questions/question6_2/pages/EmployeeEditPage.tsx`

`ex6-api-question/server6_2.cjs`
:::

::: {#ex06-62-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト6.2節

`ch06-basic/src/samples/sample6_2/pages/ProductDetailPage.tsx`

`ch06-basic/src/samples/sample6_2/pages/ProductEditPage.tsx`

`ch06-api/server6_2.cjs`

編集画面へのリンク、取得した値をフォームに設定する方法、PUTリクエストの送信、UPDATE文で更新対象を指定する方法を確認してください。
:::

::: {#ex06-62-prep-title .heading level="minor" keep-next="1"}
演習の準備
:::

::: {#ex06-62-launch .paragraph}
前の演習のAPIが起動中の場合は、APIのターミナルで［ターミナルの強制終了］をクリックしてください。続いて、［Npm スクリプト］で `ex6-api-question` の `dev:6.2` の［▷］をクリックします。Reactの開発サーバーは起動したままにします。
:::

::: {#ex06-62-menu .paragraph}
演習選択メニューから［6.2 社員情報を更新する］を選択してください。
:::

::: {#ex06-62-prepare .paragraph}
演習6.1で控えた番号の山田さんを探します。演習6.2から始める場合や番号が分からない場合は、この演習の［社員登録］から演習6.1の「演習の準備」と同じ内容で1名登録し、表示された番号を控えてください。登録機能は実装済みです。
:::

::: {#ex06-62-before .paragraph}
該当する社員の［詳細］をクリックし、表示された社員番号を確認してから［編集］をクリックしてください。修正前は社員番号が表示されても、氏名と内線番号が空欄です。
:::

::: {#ex06-62-read .paragraph keep-next="1"}
手順 a では次のファイルを開いてください。リンクの設定は確認だけで、変更は不要です。
:::

::: {#ex06-62-path .paragraph}
`ex6-question/src/questions/question6_2/pages/EmployeeDetailPage.tsx`
:::

::: {#ex06-62-steps-title .heading level="minor" keep-next="1"}
作業手順
:::

::: {#ex06-62-step-a .paragraph keep-lines="true"}
**a. 編集画面へのリンクの確認（EmployeeDetailPage.tsx 62行目付近）**<br>
［編集］の `Link` の `to` に、表示中の社員番号（`employee.id`）を含むパスが指定されていることを確認してください。社員番号105の場合は `'/exercise-6-2/employees/105/edit'` です。
:::

::: {#ex06-62-step-b .paragraph keep-lines="true"}
**b. 社員番号の取得の確認（EmployeeEditPage.tsx 17行目付近）**<br>
`useParams()` の戻り値から、編集対象の社員番号（`id`）を取り出していることを確認してください。
:::

::: {#ex06-62-step-c .paragraph keep-lines="true"}
**c. 編集画面を開いたときの処理の確認<br>（EmployeeEditPage.tsx 55行目付近）**<br>
`useEffect` 内で、`loadEmployee` に社員番号（`id`）を渡していることを確認してください。
:::

::: {#ex06-62-step-d .paragraph keep-lines="true"}
**d. 詳細検索の送信先の確認（EmployeeEditPage.tsx 33行目付近）**<br>
`loadEmployee` 内の `axios.get()` の第1引数に、`'/api/employees/'` の末尾に社員番号（`employeeId`）を付けたパスが指定されていることを確認してください。社員番号105の場合は `'/api/employees/105'` にGETリクエストを送信します。
:::

::: {#ex06-62-step-e .paragraph keep-lines="true" keep-next="1"}
**e. 編集フォームへの初期値の設定（EmployeeEditPage.tsx 40行目付近）**<br>
定数 `employee` に格納した社員情報を、次の表に従って4つのstateに反映してください。コメント e の直後に記述し、後続の `setLoaded(true)` はそのまま残してください。
:::

::: {#ex06-62-initial .table column-widths="16 32 25 27"}
| 意味 | 取得した値 | 更新用関数 | 設定方法 |
| --- | --- | --- | --- |
| 氏名 | `employee.name` | `setName` | そのまま渡す |
| 部署 | `employee.department` | `setDepartment` | そのまま渡す |
| 在席状況 | `employee.isAtDesk` | `setIsAtDesk` | `String()` で文字列に変換する |
| 内線番号 | `employee.extension` | `setExtension` | そのまま渡す |
:::

::: {#ex06-62-step-f .paragraph keep-lines="true"}
**f. 保存時に実行する関数の確認（EmployeeEditPage.tsx 111行目付近）**<br>
編集フォームの `onSubmit` に更新用関数（`handleUpdate`）が指定されていることを確認してください。
:::

::: {#ex06-62-step-g .paragraph keep-lines="true"}
**g. フォームの標準動作の確認（EmployeeEditPage.tsx 63行目付近）**<br>
`handleUpdate` の先頭で `event.preventDefault()` を呼び出していることを確認してください。
:::

::: {#ex06-62-step-h .paragraph keep-lines="true"}
**h. 更新データの確認（EmployeeEditPage.tsx 73行目付近）**<br>
更新データ（`updatedEmployee`）を作成するとき、在席状況（`isAtDesk`）を `Number()` で数値に戻していることを確認してください。
:::

::: {#ex06-62-step-i .paragraph keep-lines="true"}
**i. 更新データの送信（EmployeeEditPage.tsx 82行目付近）**<br>
`handleUpdate` の `try` ブロック内で、`axios.put()` を使ってPUTリクエストを送信し、`await` で完了を待ってください。第1引数には、`'/api/employees/'` の末尾に社員番号（`id`）を埋め込んだパスをテンプレートリテラルで指定してください。第2引数には、変更後の4項目をまとめた更新データ（`updatedEmployee`）を指定してください。
:::

::: {#ex06-62-step-j .paragraph keep-lines="true"}
**j. 更新対象の社員番号の取得（server6_2.cjs 71行目付近）**<br>
`app.put()` が受け付けるパスは `'/api/employees/:id'` です。定数 `id` に代入している空文字列 `''` を、`req.params` からパスパラメータ `id` の値を取得する式に置き換えてください。
:::

::: {#ex06-62-step-k .paragraph keep-lines="true"}
**k. 変更後の値の確認（server6_2.cjs 77行目付近）**<br>
`app.put()` 内で、更新データの4項目を `req.body` から取り出していることを確認してください。
:::

::: {#ex06-62-step-l .paragraph keep-lines="true"}
**l. UPDATE文の作成（server6_2.cjs 93行目付近）**<br>
定数 `sql` に代入している空文字列 `''` を、`employees` テーブルの `name, department, isAtDesk, extension` の順に各列の値を更新するUPDATE文に置き換えてください。`WHERE` 句で社員番号（`id`）が一致する1名に限定してください。4列の代入式と検索条件の社員番号には、それぞれ `?` を使います。
:::

::: {#ex06-62-step-m .paragraph keep-lines="true"}
**m. UPDATE文の実行（server6_2.cjs 100行目付近）**<br>
`db.prepare(sql)` に続く `run()` に、手順 l のプレースホルダーの順に5つの値を渡してください。最初の4つは変更後の値、最後の1つは手順 j の社員番号です。実行結果は定数 `result` に格納します。
:::

::: {#ex06-62-step-n .paragraph keep-lines="true"}
**n. 更新対象が見つからない場合の確認（server6_2.cjs 106行目付近）**<br>
更新件数（`result.changes`）が `0` の場合に、該当する社員が見つからなかったことを示す応答を返し、処理を終了していることを確認してください。
:::

::: {#ex06-62-step-o .paragraph keep-lines="true"}
**o. 更新完了の応答（server6_2.cjs 114行目付近）**<br>
手順 n の `if` 文の後にある `res.end()` を変更してください。`res.status()` で `204` を指定し、続けて `end()` を引数なしで呼び出してください。
:::

::: {#ex06-62-step-p .paragraph keep-lines="true"}
**p. 更新結果の表示と詳細画面への移動<br>（EmployeeEditPage.tsx 89行目付近）**<br>
`handleUpdate` の手順 i の後に、次の処理を順に追加してください。<br>
1. `alert()` で `'社員情報を更新しました。'` と表示してください。<br>
2. `navigate` に、`'/exercise-6-2/employees/'` の末尾に社員番号（`id`）を埋め込んだパスを渡し、更新した社員の詳細画面に移動してください。
:::

::: {#ex06-62-check-title .heading level="minor" keep-next="1"}
動作確認
:::

::: {#ex06-62-check-code .paragraph keep-next="1"}
手順 o の更新成功時の応答で、ステータスに `204` を指定し、`end()` に引数を渡していないことをコードで確認してください。
:::

::: {#ex06-62-check .paragraph keep-next="1"}
1．両方のファイルを保存し、APIの再起動後に社員編集画面を再読み込みしてください。現在の社員情報が入力欄と選択欄に反映されることを確認してください。
:::

![同じ社員の編集画面を開いたときの入力欄と選択欄](assets/ex06-62-comparison.png){#ex06-62-comparison}

::: {#ex06-62-check-input .paragraph keep-next="1"}
2．社員番号と氏名を確認し、部署、在席状況、内線番号を次のように変更してください。
:::

::: {#ex06-62-testdata .table column-widths="32 29 39"}
| 項目 | 変更前 | 変更後 |
| --- | --- | --- |
| 氏名 | 山田 葵 | 山田 葵（変更なし） |
| 部署 | 営業部 | 開発部 |
| 在席状況 | 離席中 | 在席中 |
| 内線番号（4桁） | 3102 | 2103 |
:::

::: {#ex06-62-saved .paragraph keep-next="1"}
3．［保存］をクリックしてください。「社員情報を更新しました。」と表示されたら［OK］をクリックします。社員詳細画面で、社員番号は変わらず、変更した3項目が反映されていることを確認してください。
:::

![変更内容を保存して同じ社員の詳細画面に戻る操作](assets/ex06-62-states.png){#ex06-62-states}

::: {#ex06-62-other-action .paragraph}
4．［社員一覧へ戻る］をクリックしてください。表示件数が変わらず、山田さんの行に「開発部」「在席中」と表示されることを確認してください。
:::

::: {#ex06-62-next .paragraph keep-next="1"}
5．社員番号102の鈴木 花子さんの［詳細］を開いて［編集］をクリックします。部署が「総務部」、内線番号が「1201」のままであることを確認し、［キャンセル］をクリックして戻ってください。
:::

![一覧で更新結果を確認し、別の社員の情報が変わっていないことを確かめる操作](assets/ex06-62-other.png){#ex06-62-other}

::::

:::: {#page-5 .source-page}

::: {#ex06-63-title .heading}
[演習 6.3. 登録した社員を削除する]{.s001}
:::

::: {#ex06-63-task .paragraph}
演習用に登録した山田 葵さんのデータを削除します。［削除］をクリックすると社員番号を含む確認メッセージを表示し、［OK］を選んだ場合だけ削除するようにしてください。
:::

::: {#ex06-63-target .exercise-target}
**修正対象ファイル**

`ex6-question/src/questions/question6_3/pages/EmployeeDetailPage.tsx`

`ex6-api-question/server6_3.cjs`
:::

::: {#ex06-63-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト6.3節

`ch06-basic/src/samples/sample6_3/pages/ProductDetailPage.tsx`

`ch06-api/server6_3.cjs`

ボタンをクリックしたときに番号を渡す方法、確認ダイアログでの分岐、DELETEリクエストの送信、DELETE文の実行を確認してください。
:::

::: {#ex06-63-prep-title .heading level="minor" keep-next="1"}
演習の準備
:::

::: {#ex06-63-launch .paragraph}
前の演習のAPIが起動中の場合は、APIのターミナルで［ターミナルの強制終了］をクリックしてください。続いて、［Npm スクリプト］で `ex6-api-question` の `dev:6.3` の［▷］をクリックします。Reactの開発サーバーは起動したままにします。
:::

::: {#ex06-63-menu .paragraph}
演習選択メニューから［6.3 登録した社員を削除する］を選択してください。
:::

::: {#ex06-63-select .paragraph}
演習6.1で控えた社員番号が分かる場合は、一覧でその番号を探してください。演習6.3から始める場合や番号が分からない場合は、まずこの演習の［社員登録］から演習6.1の「演習の準備」と同じ内容で1名登録し、表示された番号を控えてください。<br>
一覧で、控えた番号の行の［詳細］をクリックしてください。
:::

::: {#ex06-63-before .paragraph}
**社員番号101〜104の初期データは削除しないでください。** 図は演習6.2で更新した例です。部署や内線番号が図と異なる場合も、社員詳細画面で社員番号が控えた番号と一致することを確認し、［削除］をクリックしてください。修正前は確認メッセージが表示されず、社員情報が残ります。
:::

::: {#ex06-63-steps-title .heading level="minor" keep-next="1"}
作業手順
:::

::: {#ex06-63-step-a .paragraph keep-lines="true"}
**a. 削除ボタンの設定（EmployeeDetailPage.tsx 92行目付近）**<br>
［削除］ボタンの開始タグを閉じる `>` の前に `onClick` を追加してください。引数のないアロー関数を指定し、クリックしたときに社員を削除する関数（`handleDelete`）に、表示中の社員番号（`employee.id`）を渡してください。
:::

::: {#ex06-63-step-b .paragraph keep-lines="true"}
**b. 削除前の確認とキャンセル処理（EmployeeDetailPage.tsx 40行目付近）**<br>
`handleDelete` の先頭で、`window.confirm()` を使って、引数の社員番号（`employeeId`）を含む確認メッセージを表示してください。社員番号105の場合は「社員番号105の社員情報を削除しますか？」とします。［キャンセル］を選んで戻り値が `false` になった場合は、`return` で処理を終了してください。
:::

::: {#ex06-63-step-c .paragraph keep-lines="true"}
**c. 削除リクエストの送信（EmployeeDetailPage.tsx 49行目付近）**<br>
`handleDelete` の `try` ブロック内で、`axios.delete()` を使ってDELETEリクエストを送信し、`await` で完了を待ってください。第1引数には、`'/api/employees/'` の末尾に引数の社員番号（`employeeId`）を埋め込んだパスをテンプレートリテラルで指定してください。
:::

::: {#ex06-63-step-d .paragraph keep-lines="true"}
**d. 削除先の確認（server6_3.cjs 98行目付近）**<br>
`app.delete()` の第1引数が `'/api/employees/:id'` であることを確認してください。
:::

::: {#ex06-63-step-e .paragraph keep-lines="true"}
**e. 削除対象の社員番号の取得（server6_3.cjs 103行目付近）**<br>
`app.delete()` 内の定数 `id` に代入している空文字列 `''` を、`req.params` からパスパラメータ `id` の値を取得する式に置き換えてください。
:::

::: {#ex06-63-step-f .paragraph keep-lines="true"}
**f. DELETE文の作成（server6_3.cjs 108行目付近）**<br>
定数 `sql` に代入している空文字列 `''` を、`employees` テーブルから指定した社員1名だけを削除するDELETE文に置き換えてください。必ず `WHERE` 句で社員番号（`id`）が一致する行に限定し、社員番号の値には `?` を使ってください。
:::

::: {#ex06-63-step-g .paragraph keep-lines="true"}
**g. DELETE文の実行（server6_3.cjs 114行目付近）**<br>
`db.prepare(sql)` に続く `run()` の引数に、手順 e で取得した社員番号（`id`）を指定してください。実行結果は定数 `result` に格納します。
:::

::: {#ex06-63-step-h .paragraph keep-lines="true"}
**h. 削除件数が0件の場合の確認（server6_3.cjs 119行目付近）**<br>
削除件数（`result.changes`）が `0` の場合は、該当する社員が見つからなかったことを示す応答を返し、処理を終了していることを確認してください。
:::

::: {#ex06-63-step-i .paragraph keep-lines="true"}
**i. 削除完了時の応答の確認（server6_3.cjs 127行目付近）**<br>
削除に成功すると、`res.status(204).end()` で応答を返していることを確認してください。
:::

::: {#ex06-63-step-j .paragraph keep-lines="true"}
**j. 削除結果の表示と一覧画面への移動<br>（EmployeeDetailPage.tsx 55行目付近）**<br>
`handleDelete` の手順 c の後に、次の処理を順に追加してください。<br>
1. `alert()` で `'社員を削除しました。'` と表示してください。<br>
2. `navigate` に `'/exercise-6-3/employees'` を渡し、社員一覧に移動してください。
:::

::: {#ex06-63-check-title .heading level="minor" keep-next="1"}
動作確認
:::

::: {#ex06-63-check .paragraph keep-next="1"}
1．両方のファイルを保存し、APIの再起動後に社員詳細画面を再読み込みしてください。控えた社員番号と一致することを確認し、［削除］をクリックしてください。
:::

![［削除］をクリックしたときの確認メッセージ](assets/ex06-63-comparison.png){#ex06-63-comparison}

::: {#ex06-63-cancel-action .paragraph keep-next="1"}
2．最初は［キャンセル］をクリックしてください。同じ社員の詳細画面が残ります。画面を再読み込みしても、その社員の情報が表示されることを確認してください。
:::

![削除をキャンセルし、再読み込みしても社員情報が残ることを確認する操作](assets/ex06-63-cancel.png){#ex06-63-cancel}

::: {#ex06-63-confirm .paragraph keep-next="1"}
3．もう一度［削除］をクリックします。**確認メッセージの社員番号が控えた番号と一致する場合だけ、［OK］をクリックしてください。** 「社員を削除しました。」と表示されたら［OK］をクリックし、社員一覧に戻ります。
:::

![削除を確定し、社員一覧で対象の社員が消えたことを確認する操作](assets/ex06-63-states.png){#ex06-63-states}

::: {#ex06-63-after .paragraph}
4．表示件数が1件減り、控えた社員番号の行がなくなったことを確認してください。初期状態から1名だけ登録して削除した場合は、社員番号101〜104の4名が残ります。
:::

::: {#ex06-63-find .paragraph keep-next="1"}
5．［氏名］欄に「山田」と入力して［検索］をクリックしてください。ほかに山田さんがいなければ0件です。同姓の社員が残っている場合は、社員番号を照合し、削除した番号が表示されないことを確認してください。
:::

![削除後に氏名で検索し、［すべて表示］で一覧に戻す操作](assets/ex06-63-search.png){#ex06-63-search}

::: {#ex06-63-end .paragraph}
［すべて表示］で全社員を表示し、初期データの4名が残っていることを確認したら、演習は完了です。`ex6-api-question` と `ex6-question` の各ターミナルで［ターミナルの強制終了］をクリックしてください。
:::

::::
