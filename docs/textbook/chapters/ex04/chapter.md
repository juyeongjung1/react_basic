:::: {#page-1 .source-page}

::: {#ex04-chapter-number .paragraph}
4
:::

::: {#ex04-chapter-title .heading}
第4章 REST APIとの連携
:::

::: {#ex04-goals-title .heading}
演習の目標
:::

::: {#ex04-goal-1 .paragraph}
◼ URLのパスとHTTPメソッドの関係を理解できる
:::

::: {#ex04-goal-2 .paragraph}
◼ Axiosを使用してREST APIから社員情報を取得できる
:::

::: {#ex04-goal-3 .paragraph}
◼ 取得したデータをstateに格納し、画面に表示できる
:::

::: {#ex04-goal-4 .paragraph}
◼ useEffectを使用して画面表示時にデータを取得できる
:::

::: {#ex04-goal-5 .paragraph}
◼ 通信エラーに対応し、再取得できるように実装できる
:::

::::

:::: {#page-2 .source-page}

::: {#ex04-overview-title .heading}
[演習の概要]{.s001}
:::

::: {#ex04-overview .paragraph}
第3章までは、Reactのソースコードに社員データを定義して画面に表示してきました。この章では、練習用REST APIから社員情報を取得し、社員一覧画面に表示します。
:::

::: {#ex04-overview-1 .paragraph}
● REST APIのURLとHTTPメソッドを確認し、Axiosで社員情報を取得する。
:::

::: {#ex04-overview-2 .paragraph}
● 取得した社員データをstateで管理し、社員一覧を表示する。
:::

::: {#ex04-overview-3 .paragraph}
● 画面表示時の自動取得、表示の初期化、再取得、通信エラーの表示を実装する。
:::

::: {#ex04-overview-4 .paragraph}
練習用REST APIは作成済みです。データベースへの接続、REST APIの作成、社員情報の登録・更新・削除は後続の章で学習します。
:::

::: {#ex04-time-title .heading}
[予想所要時間]{.s001}
:::

::: {#ex04-time-41 .paragraph}
● 演習4.1　10分
:::

::: {#ex04-time-42 .paragraph}
● 演習4.2　10分
:::

::: {#ex04-time-43 .paragraph}
● 演習4.3　20分
:::

::: {#ex04-time-44 .paragraph}
● 演習4.4　15分
:::

::: {#ex04-time-45 .paragraph}
● 演習4.5　20分
:::

::: {#ex04-time-total .paragraph}
合計：約75分
:::

::: {#ex04-setup-title .heading}
[使用するプロジェクトと準備]{.s001}
:::

::: {#ex04-setup-projects .paragraph}
練習用REST APIには `ex4-api`、Reactの実装には `ex4-question` を使用します。研修開始時に登録したワークスペースに、両方のフォルダーが表示されていることを確認してください。
:::

::: {#ex04-setup-stop .paragraph}
講義で起動した `ch04-api` や、前の演習の開発サーバーが起動中の場合は、それぞれのターミナルを選択し、［Ctrl］＋［C］で停止してください。演習では `ex4-api` を使用します。
:::

::: {#ex04-setup-flow .paragraph}
演習4.1でREST APIを起動します。4.1が終わったら、APIを停止せず、次の手順でReactの開発サーバーも起動してください。React側は4.5の終了まで使います。
:::

::: {#ex04-setup-tree .code code-label="演習用プロジェクトの構成" example="true"}
```text
ex4-api/               ← REST API用
├─ package.json
└─ server.cjs
ex4-question/          ← Reactの演習用
├─ package.json
├─ package-lock.json
├─ vite.config.ts
└─ src/
```
:::

::: {#ex04-setup-install .paragraph}
1．VS Codeで `ex4-question` を右クリックし、［統合ターミナルで開く］を選択してください。パスの末尾が `ex4-question` であることを確認し、初回のみ次のコマンドを実行してください。
:::

::: {#ex04-setup-install-command .code}
```powershell
npm install
```
:::

::: {#ex04-setup-start .paragraph}
2．`ex4-question` の直下に `node_modules` が作成されていることを確認します。［Npm スクリプト］で `ex4-question` の `package.json` を展開し、`dev`（右側に `vite` と表示される行）の［▷］をクリックしてください。
:::

::: {#ex04-setup-fallback .paragraph}
実行ボタンから起動できない場合は、エラーを確認し、`ex4-question` の統合ターミナルで `npm run dev` を実行してください。
:::

::: {#ex04-setup-local .paragraph}
3．ターミナルの `Local` に表示されたURLをブラウザーで開いてください。演習選択メニューから対象の演習を選択します。
:::

::: {#ex04-setup-proxy .paragraph}
Axiosと、`/api` から始まるリクエストを練習用REST APIへ転送するViteの設定は用意されています。Axiosの個別インストールやプロキシ設定の変更は必要ありません。Reactからは `/api/employees` のようにURLのパスを指定します。
:::

::: {#ex04-setup-note .paragraph}
各演習の「参考サンプル」はメインテキストの講義用ファイルです。問題文と同じ記号（a.、b.、c. …）のコメントに沿って、`ex4-question` を編集してください。前の演習のファイルをコピーする必要はありません。見出しの行番号は、配布時の問題版で指示コメントが始まる行を示します。
:::

::::

:::: {#page-3 .source-page}

::: {#ex04-41-title .heading}
[演習 4.1. REST APIのURLとHTTPメソッドを確認する]{.s001}
:::

::: {#ex04-41-task .paragraph}
テキスト4.1節（249〜254ページ）で学習したREST APIの考え方を、社員管理システムに当てはめます。練習用REST APIを起動し、ブラウザーから社員一覧のデータを取得しましょう。
:::

::: {#ex04-41-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト4.1節（249〜254ページ）、4.2節の練習用REST APIの起動手順

`ch04-api/server.cjs`

URLとHTTPメソッドで操作内容を指定する考え方と、練習用REST APIの起動方法を確認してください。
:::

::: {#ex04-41-steps-title .heading level="minor"}
作業手順
:::

::: {#ex04-41-step-a .paragraph keep-lines="true" keep-next="1"}
**a. HTTPメソッドとURLの対応**<br>社員情報を操作するREST APIを設計する場合、次の処理にどのHTTPメソッドを使用するかを考えて、表の空欄を埋めてください。
:::

::: {#ex04-41-method-table .table}
| 処理内容 | HTTPメソッド | URLのパス |
| --- | --- | --- |
| 社員一覧の取得 | ＿＿＿＿ | `/api/employees` |
| 社員番号101の情報の取得 | ＿＿＿＿ | `/api/employees/101` |
| 新しい社員の登録 | ＿＿＿＿ | `/api/employees` |
| 社員番号101の情報の更新 | ＿＿＿＿ | `/api/employees/101` |
| 社員番号101の情報の削除 | ＿＿＿＿ | `/api/employees/101` |
:::

::: {#ex04-41-api-scope .paragraph}
※上の表はREST APIを設計する場合の例です。本章の練習用REST APIに実装されているのは、社員一覧を取得するGET `/api/employees` のみです。それ以外の操作は実行しません。
:::

::: {#ex04-41-step-b .paragraph keep-lines="true" keep-next="1"}
**b. 練習用REST APIの起動**<br>起動前にブラウザーの新しいタブで `http://127.0.0.1:3001/api/employees` を開き、接続できないことを確認してください。<br>1．VS Codeで `ex4-api` を右クリックし、［統合ターミナルで開く］を選択してください。パスの末尾が `ex4-api` であることを確認します。初回のみ次のコマンドを実行してください。
:::

::: {#ex04-41-install .code}
```powershell
npm install
```
:::

::: {#ex04-41-start .paragraph keep-next="1"}
2．同じターミナルで次のコマンドを実行してください。nodemon がREST APIを起動し、`server.cjs` を保存すると自動で再起動します。
:::

::: {#ex04-41-start-command .code}
```powershell
npm start
```
:::

::: {#ex04-41-start-check .paragraph}
ターミナルに `REST API: http://127.0.0.1:3001/api/employees` と表示されることを確認してください。「ポート3001は使用中です」と表示された場合は、使用中のサーバーを停止し、`npm start` を再実行してください。演習4.5で停止するまでは、REST APIを起動したままにしてください。
:::

::: {#ex04-41-step-c .paragraph keep-lines="true" keep-next="1"}
**c. JSON形式の社員情報の確認**<br>手順 b で開いたブラウザーのタブに戻り、再読み込みしてください（URL: `http://127.0.0.1:3001/api/employees`）。JSON形式で4名分の社員情報が返されます。各プロパティの意味と値を、次の表と照合してください。
:::

::: {#ex04-41-property-table .table}
| プロパティ名 | 意味 | 型 |
| --- | --- | --- |
| `id` | 社員番号 | `number` |
| `name` | 氏名 | `string` |
| `department` | 部署 | `string` |
| `isAtDesk` | 在席中かどうか（`true`: 在席中、`false`: 離席中） | `boolean` |
:::

::: {#ex04-41-data-table .table column-widths="20 19 25 36"}
| 社員番号（`id`） | 氏名（`name`） | 部署（`department`） | 在席中かどうか（`isAtDesk`） |
| --- | --- | --- | --- |
| 101 | `'田中 太郎'` | `'開発部'` | `true` |
| 102 | `'鈴木 花子'` | `'総務部'` | `false` |
| 103 | `'佐藤 健一'` | `'営業部'` | `true` |
| 104 | `'伊藤 美咲'` | `'開発部'` | `false` |
:::

::: {#ex04-41-json-note .paragraph}
表の文字列はJavaScriptの記法で表していますが、REST APIが返すJSONでは、プロパティ名と文字列の値はダブルクォーテーションで囲まれます。
:::

::: {#ex04-41-check-title .heading level="minor"}
動作確認
:::

::: {#ex04-41-check .paragraph}
REST APIの起動後、指定したURLをブラウザーで開き、社員番号（`id`）が101〜104の4件のJSONデータが取得できることを確認してください。社員番号101の氏名（`name`）は `'田中 太郎'`、部署（`department`）は `'開発部'`、在席中かどうか（`isAtDesk`）は `true` です。Reactの開発サーバーを起動しなくても、REST APIからデータを取得できます。
:::

![REST APIを起動する前と起動した後の接続結果](assets/ex04-41-comparison.png){#ex04-41-comparison}

::::

:::: {#page-4 .source-page}

::: {#ex04-42-title .heading}
[演習 4.2. Axiosで社員一覧を取得する]{.s001}
:::

::: {#ex04-42-task .paragraph}
Axiosを使って練習用REST APIから社員情報を取得し、取得した配列と件数をブラウザーのコンソールに出力します。画面への一覧表示は次の演習で行います。
:::

::: {#ex04-42-target .exercise-target}
**修正対象ファイル**

`ex4-question/src/components/Q4_2.tsx`
:::

::: {#ex04-42-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト4.2節（256〜263ページ）

`ch04-basic/src/components/Sample4_2.tsx`

Axiosのインポート、非同期関数、awaitでレスポンスを取得する方法、response.dataの参照方法を確認してください。
:::

::: {#ex04-42-steps-title .heading level="minor"}
作業手順
:::

::: {#ex04-42-step-a .paragraph keep-lines="true"}
**a. Axiosの読み込み（Q4_2.tsx 3行目付近）**<br>
社員一覧を取得するため、ファイルの先頭のコメント a の直後で `'axios'` から `axios` をデフォルトインポートしてください。
:::

::: {#ex04-42-step-b .paragraph keep-lines="true"}
**b. 社員情報を取得する関数（handleGetEmployees）の作成（Q4_2.tsx 8行目付近）**<br>
関数コンポーネント内のコメント b の直後に、引数のない非同期関数（`handleGetEmployees`）を作成してください。`async` を使用し、次の処理を関数内に記述してください。<br>
1. `axios.get()` の第1引数にURLのパス `'/api/employees'` を指定し、GETリクエストを送信してください。ホスト名やポート番号は付けません。`await` で受け取ったレスポンスを定数 `response` に格納してください。<br>
2. `console.log()` で社員データの配列（`response.data`）を出力してください。<br>
3. 続けて、`console.log()` に文字列 `'取得件数：'` と配列の要素数（`response.data.length`）を引数として渡し、取得件数を出力してください。
:::

::: {#ex04-42-step-c .paragraph keep-lines="true"}
**c. ボタンのイベント設定（Q4_2.tsx 23行目付近）**<br>
［社員一覧を取得］ボタンの開始タグを閉じる `>` より前に `onClick` を追加し、クリック時に社員情報を取得する関数（`handleGetEmployees`）が実行されるようにしてください。
:::

::: {#ex04-42-check-title .heading level="minor" keep-next="1"}
動作確認
:::

::: {#ex04-42-check-servers .paragraph keep-lines="true"}
**演習4.1のAPIサーバー（`ex4-api`）は停止しないでください。別のターミナルで `ex4-question` のReact開発サーバー（Vite）も起動していることを確認してください。**<br>
`ex4-question` の `Local` にURLが表示されていれば、手順2へ進みます。
:::

::: {#ex04-42-check .paragraph keep-lines="true"}
1．未起動の場合は、初回のみ `ex4-question` で `npm install` を実行します。VS Codeの［Npm スクリプト］で `ex4-question` の `package.json` を展開し、`dev` の［▷］をクリックします。<br>
※［▷］で起動できない場合のみ、`ex4-question` で `npm run dev` を実行します。<br>
2．ブラウザーで `http://127.0.0.1:3001/api/employees` を開き、4名分のJSONを確認します。<br>
3．別のタブで `Local` のURLを開き、［4.2 Axiosで社員一覧を取得する］を選びます。<br>
［F12］で開発者ツールを開き、［コンソール］の出力をクリアします。<br>
［社員一覧を取得］を1回クリックします。
:::

![同じボタン操作によるコンソールの修正前と修正後](assets/ex04-42-comparison.png){#ex04-42-comparison}

::: {#ex04-42-check-result .paragraph}
コンソールで取得件数が4、配列を展開して社員番号（`id`）が101〜104であることを確認してください。画面は変わりません。通信失敗時の処理は4.5で学習します。
:::

::::

:::: {#page-5 .source-page}

::: {#ex04-43-title .heading}
[演習 4.3. 取得した社員情報を一覧表示する]{.s001}
:::

::: {#ex04-43-task .paragraph}
第2章で作成した社員一覧を、REST APIから取得した社員データを使って表示します。［社員一覧を取得］をクリックすると、取得件数と社員番号・氏名・部署・在席状況が表示されるようにしてください。
:::

::: {#ex04-43-target .exercise-target}
**修正対象ファイル**

`ex4-question/src/components/Q4_3.tsx`
:::

::: {#ex04-43-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト4.3節（266〜270ページ）、2.6節（117〜125ページ）

`ch04-basic/src/components/Sample4_3.tsx`

`ch02-basic/src/components/Sample2_6.tsx`

配列の型を指定するuseState、axios.getの型指定、response.dataでstateを更新する方法を確認してください。表の繰り返し表示は2.6節と同じです。
:::

::: {#ex04-43-steps-title .heading level="minor"}
作業手順
:::

::: {#ex04-43-step-a .paragraph keep-lines="true"}
**a. useStateのインポートの確認（Q4_3.tsx 3行目付近）**<br>
`'react'` から `useState` を読み込んでいることを確認してください。
:::

::: {#ex04-43-step-b .paragraph keep-lines="true"}
**b. Axiosのインポートの確認（Q4_3.tsx 7行目付近）**<br>
`'axios'` から `axios` を読み込んでいることを確認してください。
:::

::: {#ex04-43-step-c .paragraph keep-lines="true" keep-next="1"}
**c. 社員情報の型の確認（Q4_3.tsx 12行目付近）**<br>
社員1名分の型（`Employee`）の各プロパティが、APIから取得する社員情報に対応していることを確認してください。
:::

::: {#ex04-43-step-c-table .table}
| プロパティ名 | 意味 | 型 |
| --- | --- | --- |
| `id` | 社員番号 | `number` |
| `name` | 氏名 | `string` |
| `department` | 部署 | `string` |
| `isAtDesk` | 在席中かどうか（`true`: 在席中、`false`: 離席中） | `boolean` |
:::

::: {#ex04-43-step-d .paragraph keep-lines="true" keep-next="1"}
**d. 社員データを管理するstateの定義（Q4_3.tsx 24行目付近）**<br>
コメント d の直後の空欄に、`useState` を使って、APIから取得した社員データの配列（`employees`）を管理するstateを定義してください。`useState` の型引数に配列の型を指定してください。<br>
次に、手順 h の直下の `<tbody>` 内で、`employees.map()` を囲む `{/*` と `*/}` の2行だけを削除してください。
:::

::: {#ex04-43-step-d-table .table}
| state名 | 意味 | 型 | 更新用関数名 | 初期値 |
| --- | --- | --- | --- | --- |
| `employees` | APIから取得した社員情報の配列 | `Employee[]` | `setEmployees` | `[]` |
:::

::: {#ex04-43-step-e .paragraph keep-lines="true" punctuation-font="inherit"}
**e. 社員データを取得してstateを更新する関数（handleGetEmployees）の作成<br>（Q4_3.tsx 32行目付近）**<br>
コメント e の直後に、引数のない非同期関数（`handleGetEmployees`）を作成してください。<br>
1. `axios.get()` の型引数に社員データの配列の型（`Employee[]`）、第1引数にURLのパス `'/api/employees'` を指定し、GETリクエストを送信してください。`await` で受け取ったレスポンスを定数 `response` に格納してください。<br>
2. レスポンスに含まれる社員データ（`response.data`）を更新用関数（`setEmployees`）に渡してください。
:::

::: {#ex04-43-step-f .paragraph keep-lines="true"}
**f. ボタンのイベント設定（Q4_3.tsx 43行目付近）**<br>
［社員一覧を取得］ボタンの開始タグを閉じる `>` より前に `onClick` を追加し、クリック時に社員データを取得する関数（`handleGetEmployees`）が実行されるようにしてください。
:::

::: {#ex04-43-step-g .paragraph keep-lines="true"}
**g. 取得件数の表示（Q4_3.tsx 50行目付近）**<br>
取得件数を表示する `<p>` の開始タグを閉じる `>` と `</p>` の間にある仮の文字列 `'未設定'` を、社員データの配列（`employees`）の要素数（`employees.length`）を表示するJSXの式と単位「件」に置き換えてください。
:::

::: {#ex04-43-step-h .paragraph keep-lines="true"}
**h. 社員一覧の表示処理の確認（Q4_3.tsx 65行目付近）**<br>
手順 e でAPIから取得した社員データ（`response.data`）が、`setEmployees` を通じて `employees.map()` の **`employees`** に反映されることを確認してください。
:::

::: {#ex04-43-check-title .heading level="minor"}
動作確認
:::

::: {#ex04-43-check .paragraph}
メニューから［4.3 取得した社員情報を一覧表示する］を選択してください。実装後の初期状態で社員データの行がなく、取得件数が0件と表示されることを確認し、［社員一覧を取得］を1回クリックしてください。
:::

![［社員一覧を取得］をクリックしたときの修正前と修正後](assets/ex04-43-comparison.png){#ex04-43-comparison}

![完成後の初期状態と社員一覧取得後の画面](assets/ex04-43-states.png){#ex04-43-states}

::: {#ex04-43-result .paragraph}
取得件数が4件となり、演習4.1（手順 c）の社員データの一覧表にある4名の社員情報が表示されます。田中 太郎・佐藤 健一の在席状況は緑色の太字で「在席中」、鈴木 花子・伊藤 美咲は赤色の太字で「離席中」と表示されることを確認してください。もう一度［社員一覧を取得］をクリックしても、社員数が増えず4件のままであることを確認してください。
:::

::::

:::: {#page-6 .source-page}

::: {#ex04-44-title .heading}
[演習 4.4. 社員一覧を自動的に表示する]{.s001}
:::

::: {#ex04-44-task .paragraph}
画面を開くと、REST APIから社員情報を自動的に取得して一覧に表示します。［表示を初期化］で画面の一覧を空にし、［再取得］で同じAPIから社員情報を取得して再び表示できるようにします。
:::

::: {#ex04-44-target .exercise-target}
**修正対象ファイル**

`ex4-question/src/components/Q4_4.tsx`
:::

::: {#ex04-44-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト4.4節（273〜277ページ）、2.4節（91〜99ページ）

`ch04-basic/src/components/Sample4_4.tsx`

`ch02-basic/src/components/Sample2_4.tsx`

非同期関数をuseEffectの外側に定義し、useEffectから呼び出す方法、依存配列に空配列を指定する方法、onClickに関数を渡す方法を確認してください。
:::

::: {#ex04-44-steps-title .heading level="minor"}
作業手順
:::

::: {#ex04-44-step-a .paragraph keep-lines="true"}
**a. useEffectの読み込み（Q4_4.tsx 3行目付近）**<br>
画面を開いたときに社員一覧を取得するため、`'react'` の既存の名前付きインポートに `useEffect` を追加してください。`useState` はそのまま残してください。
:::

::: {#ex04-44-step-b .paragraph keep-lines="true"}
**b. 社員データを管理するstateの確認（Q4_4.tsx 18行目付近）**<br>
社員データの配列（`employees`）を管理するstateを確認してください。
:::

::: {#ex04-44-step-c .paragraph keep-lines="true"}
**c. 社員一覧を取得する関数の確認（Q4_4.tsx 23行目付近）**<br>
社員一覧を取得する非同期関数（`loadEmployees`）の定義を確認してください。<br>
関数の定義は変更しないでください。
:::

::: {#ex04-44-step-d .paragraph keep-lines="true"}
**d. 社員一覧の取得先の確認（Q4_4.tsx 28行目付近）**<br>
`axios.get()` の第1引数に `'/api/employees'` が指定されていることを確認してください。
:::

::: {#ex04-44-step-e .paragraph keep-lines="true"}
**e. 取得結果の受け取りの確認（Q4_4.tsx 31行目付近）**<br>
`axios.get()` の結果を `await` で受け取り、定数 `response` に格納していることを確認してください。
:::

::: {#ex04-44-step-f .paragraph keep-lines="true"}
**f. 社員データの更新処理の確認（Q4_4.tsx 35行目付近）**<br>
取得した社員データ（`response.data`）を更新用関数（`setEmployees`）に渡していることを確認してください。
:::

::: {#ex04-44-step-g .paragraph keep-lines="true"}
**g. 画面表示時の自動取得（Q4_4.tsx 41行目付近）**<br>
非同期関数（`loadEmployees`）の定義の後、`return` の前にあるコメント g の直後に `useEffect` を記述してください。第1引数には引数のないアロー関数を指定してください。関数の本体を `{ }` で囲み、その中で `loadEmployees()` を呼び出してください。アロー関数からは値を返しません。`useEffect` の第2引数には空配列 `[]` を指定してください。
:::

::: {#ex04-44-step-h .paragraph keep-lines="true"}
**h. 表示を初期化するボタンの設定（Q4_4.tsx 50行目付近）**<br>
［表示を初期化］ボタンの開始タグを閉じる `>` より前に `onClick` を追加してください。<br>
クリック時に社員データの更新用関数（`setEmployees`）に空配列 `[]` を渡す、引数のないアロー関数を指定してください。
:::

::: {#ex04-44-step-i .paragraph keep-lines="true"}
**i. 再取得ボタンの設定（Q4_4.tsx 58行目付近）**<br>
［再取得］ボタンの開始タグを閉じる `>` より前に `onClick` を追加し、クリック時に社員一覧を取得する関数（`loadEmployees`）が実行されるようにしてください。
:::

::: {#ex04-44-check-title .heading level="minor"}
動作確認
:::

::: {#ex04-44-check .paragraph}
メニューから［4.4 社員一覧を自動的に表示する］を選択してください。ボタンを押さずに、取得件数が4件になり、4名の社員情報が表示されることを確認してください。
:::

![同じ画面を開いたときの修正前と修正後](assets/ex04-44-comparison.png){#ex04-44-comparison}

::: {#ex04-44-reset .paragraph keep-lines="true" keep-next="1"}
［表示を初期化］をクリックしてください。取得件数が0件になり、表の見出しだけが残ることを確認してください。
:::

::: {#ex04-44-refetch .paragraph keep-lines="true"}
［再取得］をクリックしてください。取得件数が4件に戻り、同じ4名の社員情報が再び表示されることを確認してください。
:::

![自動取得後、表示を初期化した後、再取得した後の社員一覧](assets/ex04-44-states.png){#ex04-44-states}

::::

:::: {#page-7 .source-page}

::: {#ex04-45-title .heading}
[演習 4.5. 通信エラーを表示し、再取得できるようにする]{.s001}
:::

::: {#ex04-45-task .paragraph}
REST APIとの通信に失敗した場合は、社員一覧を空にし、エラーメッセージを表示します。REST APIを再び起動した後に［再取得］をクリックすると、同じ画面で社員一覧が表示され、エラーメッセージも消えるようにしてください。
:::

::: {#ex04-45-target .exercise-target}
**修正対象ファイル**

`ex4-question/src/components/Q4_5.tsx`
:::

::: {#ex04-45-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト4.5節（281〜285ページ）、2.5節（103〜111ページ）

`ch04-basic/src/components/Sample4_5.tsx`

`ch02-basic/src/components/Sample2_5.tsx`

tryとcatchによる例外処理、console.errorによる開発者向けの出力、stateと論理AND演算子によるエラーメッセージの表示方法を確認してください。
:::

::: {#ex04-45-steps-title .heading level="minor"}
作業手順
:::

::: {#ex04-45-step-a .paragraph keep-lines="true"}
**a. 社員データを管理するstateの確認（Q4_5.tsx 14行目付近）**<br>
社員データの配列（`employees`）を管理するstateを確認してください。
:::

::: {#ex04-45-step-b .paragraph keep-lines="true"}
**b. エラーメッセージの初期値の確認（Q4_5.tsx 19行目付近）**<br>
エラーメッセージ（`errorMessage`）の初期値が空文字列 `''` であることを確認してください。
:::

::: {#ex04-45-step-c .paragraph keep-lines="true" keep-next="1"}
**c. エラーメッセージの更新用関数の確認（Q4_5.tsx 22行目付近）**<br>
エラーメッセージの更新用関数が `setErrorMessage` であることを確認してください。
:::

::: {#ex04-45-step-a-c-table .table column-widths="20 28 17 24 11"}
| state名 | 意味 | 型 | 更新用関数名 | 初期値 |
| --- | --- | --- | --- | --- |
| `employees` | 取得した社員情報の配列 | `Employee[]` | `setEmployees` | `[]` |
| `errorMessage` | 利用者向けのエラーメッセージ | `string` | `setErrorMessage` | `''` |
:::

::: {#ex04-45-step-d .paragraph keep-lines="true"}
**d. 通信処理をtryとcatchで囲む（Q4_5.tsx 28行目付近）**<br>
社員一覧を取得する非同期関数（`loadEmployees`）の中で、既存のGETリクエストと社員データの更新処理を `try` ブロックの中に移動してください。`axios.get()` の第1引数は `'/api/employees'` のままにします。続けて `catch` ブロックを記述し、例外情報を変数 `error` で受け取ってください。
:::

::: {#ex04-45-step-e .paragraph keep-lines="true"}
**e. 通信が成功したときの処理（Q4_5.tsx 36行目付近）**<br>
`try` ブロック内で、社員データ（`response.data`）を `setEmployees` に渡す処理の直後に、エラーメッセージ（`errorMessage`）を空文字列 `''` に戻す処理を追加してください。
:::

::: {#ex04-45-step-f .paragraph keep-lines="true"}
**f. 通信に失敗したときの処理（Q4_5.tsx 40行目付近）**<br>
`catch` ブロック内で次の3つの処理を記述してください。<br>
1. `console.error()` に例外情報（`error`）を渡して、ブラウザーのコンソールに出力してください。<br>
2. 社員データの配列（`employees`）を空配列 `[]` に更新してください。<br>
3. エラーメッセージ（`errorMessage`）に文字列 `'社員情報の取得に失敗しました。'` を設定してください。
:::

::: {#ex04-45-step-g .paragraph keep-lines="true"}
**g. 画面表示時の自動取得の確認（Q4_5.tsx 48行目付近）**<br>
`useEffect` が、画面を表示したときに社員一覧を取得する非同期関数（`loadEmployees`）を呼び出していることを確認してください。
:::

::: {#ex04-45-step-h .paragraph keep-lines="true"}
**h. エラーメッセージの表示（Q4_5.tsx 59行目付近）**<br>
`return` 内のコメント h の直後、`<h1>` の終了タグと［再取得］ボタンの間に、エラーメッセージ（`errorMessage`）が空文字列 `''` ではない場合だけ表示する `<p>` 要素を追加してください。論理AND演算子（`&&`）を使用し、`<p>` の内容には `errorMessage` の値をJSXの式で表示してください。`className` に `'alert alert-danger'`、`role` に `'alert'` を指定してください。
:::

::: {#ex04-45-step-i .paragraph keep-lines="true"}
**i. 再取得ボタンの確認（Q4_5.tsx 64行目付近）**<br>
［再取得］ボタンの `onClick` に、社員一覧を取得する非同期関数（`loadEmployees`）が指定されていることを確認してください。
:::

::: {#ex04-45-check-title .heading level="minor"}
動作確認
:::

::: {#ex04-45-check .paragraph}
メニューから［4.5 通信エラーを表示し、再取得できるようにする］を選択してください。最初にREST APIが起動している状態で、4件の社員情報が表示されることを確認します。
:::

::: {#ex04-45-check-stop .paragraph}
1．`ex4-api` のREST APIを起動しているターミナルを選択し、［Ctrl］＋［C］で停止してください。Reactの開発サーバーは起動したままにします。
:::

::: {#ex04-45-check-error .paragraph}
2．ブラウザーの［再取得］を1回クリックしてください。取得件数が0件となり、社員一覧が空になって「社員情報の取得に失敗しました。」と表示されることを確認してください。
:::

![REST API停止後に［再取得］をクリックしたときの修正前と修正後](assets/ex04-45-comparison.png){#ex04-45-comparison}

::: {#ex04-45-check-restart .paragraph}
3．停止した `ex4-api` のターミナルで `npm start` を実行し、REST APIを再起動してください。ブラウザーは再読み込みせずに、同じ画面で［再取得］を1回クリックします。取得件数が4件に戻り、エラーメッセージが消えることを確認してください。
:::

![REST API停止時のエラー表示と再起動後の再取得](assets/ex04-45-states.png){#ex04-45-states}

::: {#ex04-45-check-finish .paragraph}
通信に失敗した際はコンソールにエラー情報が出力され、通信に成功した際は画面のエラーメッセージが消えて社員一覧が表示されれば、演習完了です。確認が終わったら `ex4-question` と `ex4-api` の開発サーバーをそれぞれ停止してください。
:::

::::
