:::: {#page-1 .source-page}

::: {#ex03-chapter-number .paragraph}
3
:::

::: {#ex03-chapter-title .heading}
第3章 ルーティングと画面構成
:::

::: {#ex03-goals-title .heading}
演習の目標
:::

::: {#ex03-goal-1 .paragraph}
◼ コンポーネントを分割し、Propsを使用して社員情報を表示できる
:::

::: {#ex03-goal-2 .paragraph}
◼ React Routerを使用して、URLに応じた画面表示を実装できる
:::

::: {#ex03-goal-3 .paragraph}
◼ 共通レイアウトの中に各画面を表示できる
:::

::: {#ex03-goal-4 .paragraph}
◼ LinkとNavLinkを使用して、画面遷移を実装できる
:::

::: {#ex03-goal-5 .paragraph}
◼ URLパラメータを取得し、社員番号を画面に表示できる
:::

::: {#ex03-goal-6 .paragraph}
◼ useNavigateを使用して、プログラムから画面遷移できる
:::

::::

:::: {#page-2 .source-page}

::: {#ex03-overview-title .heading}
[演習の概要]{.s001}
:::

::: {#ex03-overview .paragraph}
第2章に引き続き、社員管理システムを作成します。第3章では、社員ごとに氏名・部署・社員番号をカードに表示し、複数の画面を持つSPAへ発展させます。
:::

::: {#ex03-overview-1 .paragraph}
● 社員カードを部品化し、親コンポーネントから社員情報を渡す。
:::

::: {#ex03-overview-2 .paragraph}
● ホーム、社員一覧、ご利用案内をURLに応じて表示し、ヘッダー・メニュー・フッターを共通化する。
:::

::: {#ex03-overview-3 .paragraph}
● 社員一覧から詳細画面や登録画面へ移動できるようにする。
:::

::: {#ex03-overview-4 .paragraph}
この章では4名分の社員データを使用します。データの取得・登録は行いません。
:::

::: {#ex03-time-title .heading}
[予想所要時間]{.s001}
:::

::: {#ex03-time-31 .paragraph}
● 演習3.1　10分
:::

::: {#ex03-time-32 .paragraph}
● 演習3.2　10分
:::

::: {#ex03-time-33 .paragraph}
● 演習3.3　15分
:::

::: {#ex03-time-34 .paragraph}
● 演習3.4　10分
:::

::: {#ex03-time-35 .paragraph}
● 演習3.5　15分
:::

::: {#ex03-time-36 .paragraph}
● 演習3.6　10分
:::

::: {#ex03-time-total .paragraph}
合計：約70分
:::

::: {#ex03-setup-title .heading}
[使用するプロジェクトと準備]{.s001}
:::

::: {#ex03-setup-projects .paragraph}
この章では、問題用プロジェクト `ex3-question` を使用します。研修開始時に登録したワークスペースに、`ex3-question` が表示されていることを確認してください。前の章の開発サーバーが起動中の場合は停止してください。
:::

::: {#ex03-setup-tree .code code-label="演習用プロジェクトの構成" example="true"}
```text
ex3-question/          ← このフォルダーで npm install
├─ package.json
├─ package-lock.json
├─ index.html
└─ src/
```
:::

::: {#ex03-setup-terminal .paragraph numbered="true" keep-next="1"}
1．エクスプローラーの `ex3-question` を右クリックし、［統合ターミナルで開く］を選択してください。ターミナルのパスの末尾が `ex3-question` であることを確認し、次のコマンドを実行してください。
:::

::: {#ex03-setup-commands .code}
```powershell
npm install
```
:::

::: {#ex03-setup-urls .paragraph}
2．インストールが完了し、`ex3-question` の直下に `node_modules` があることを確認してください。

3．［Npm スクリプト］で `ex3-question` の `package.json` を展開し、`dev`（右側に `vite` と表示される行）の［▷］をクリックしてください。ターミナルの `Local` に表示されたURLをブラウザーで開きます。すでに起動している場合は、新たに起動する必要はありません。
:::

::: {#ex03-setup-dev-fallback .paragraph}
※実行ボタンで起動できない場合は、エラーを確認したうえで `ex3-question` のターミナルで `npm run dev` を実行してください。
:::

::: {#ex03-setup-reference-note .paragraph}
各演習の「参考サンプル」には、メインテキストの講義で使用したファイルを記載しています。講義用のソースコードを参考に、`ex3-question` を編集してください。
:::

::: {#ex03-setup-procedure .paragraph}
ブラウザーの演習選択メニューから対象の演習を選択し、`ex3-question` の修正対象ファイルを開いてください。問題文と同じ記号（a.、b.、c. …）のコメントに沿って作業し、保存してください。演習の動作確認には `ex3-question` の開発サーバーのURLを使用します。見出しの行番号は、配布時の問題版で指示コメントが始まる行を示します。
:::

::: {#ex03-setup-independent .paragraph}
各演習には、それまでに学習した内容を反映したファイルがあらかじめ用意されています。前の演習のファイルをコピーする必要はありません。画面のURLには演習を識別するための `/exercise-3-2` などのパスが付いています。
:::

::::

:::: {#page-3 .source-page}

::: {#ex03-31-title .heading}
[演習 3.1. 社員カードをコンポーネントに分割する]{.s001}
:::

::: {#ex03-31-task .paragraph}
社員一覧画面を、社員1名分の情報を表示する社員カードと、そのカードを並べる社員一覧に分割します。Propsで社員ごとの情報を渡し、4名分のカードを表示してください。カードと一覧の基本レイアウトは用意されています。
:::

::: {#ex03-31-target .exercise-target}
**修正対象ファイル**

`ex3-question/src/questions/question3_1/components/EmployeeCard.tsx`

`ex3-question/src/questions/question3_1/pages/EmployeeListPage.tsx`
:::

::: {#ex03-31-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト3.1節（155〜166ページ）

`ch03-basic/src/components/ProductCard.tsx`

`ch03-basic/src/components/Sample3_1.tsx`

Propsの型定義と受け取り方、親コンポーネントから配列の値を渡す方法を確認してください。
:::

::: {#ex03-31-steps-title .heading level="minor"}
作業手順
:::

::: {#ex03-31-step-a .paragraph keep-lines="true" keep-next="1"}
**a. Propsの型の定義（EmployeeCard.tsx 4行目付近）**<br>
型エイリアス `EmployeeCardProps` を定義してください。受け取るプロパティは次のとおりです。
:::

::: {#ex03-31-props .table}
| プロパティ名 | 意味 | 型 |
| --- | --- | --- |
| `id` | 社員番号 | `number` |
| `name` | 氏名 | `string` |
| `department` | 部署 | `string` |
:::

::: {#ex03-31-step-b .paragraph keep-lines="true"}
**b. Propsの受け取り（EmployeeCard.tsx 9行目付近）**<br>
`EmployeeCard` の引数で `EmployeeCardProps` 型のPropsを受け取り、分割代入で社員番号（`id`）、氏名（`name`）、部署（`department`）を取り出してください。
:::

::: {#ex03-31-step-c .paragraph keep-lines="true"}
**c. 社員カードの表示（EmployeeCard.tsx 18行目付近）**<br>
カード内の3か所の `'未設定'` を、上から順に氏名（`name`）、部署（`department`）、社員番号（`id`）を表示するJSXの式に置き換えてください。
:::

::: {#ex03-31-step-d .paragraph keep-lines="true"}
**d. 子コンポーネントのインポート（EmployeeListPage.tsx 4行目付近）**<br>
社員ごとにカードを表示するため、コメント d の直後で `'../components/EmployeeCard'` から社員カード（`EmployeeCard`）をデフォルトインポートしてください。
:::

::: {#ex03-31-step-e .paragraph keep-lines="true" keep-next="1"}
**e. 社員データの確認（EmployeeListPage.tsx 9行目付近）**<br>
カードに渡す4名分の社員データ（`employees`）は配列で用意してあります。各要素の社員番号（`id`）、氏名（`name`）、部署（`department`）を確認してください。
:::

::: {#ex03-31-step-e-table .table}
| 社員番号（`id`） | 氏名（`name`） | 部署（`department`） |
| --- | --- | --- |
| `101` | `'田中 太郎'` | `'開発部'` |
| `102` | `'鈴木 花子'` | `'総務部'` |
| `103` | `'佐藤 健一'` | `'営業部'` |
| `104` | `'伊藤 美咲'` | `'開発部'` |
:::

::: {#ex03-31-step-f .paragraph keep-lines="true"}
**f. 社員カードの配置（EmployeeListPage.tsx 26行目付近）**<br>
`map()` を使用し、社員データ（`employees`）の各要素に対して `EmployeeCard` を1つずつ配置してください。1件分の社員情報を受け取る変数名は `employee` とします。社員番号（`employee.id`）をProps `id`、氏名（`employee.name`）をProps `name`、部署（`employee.department`）をProps `department` に渡してください。`key` にも社員番号（`employee.id`）を指定してください。
:::

::: {#ex03-31-check-title .heading level="minor"}
動作確認
:::

::: {#ex03-31-check .paragraph}
ブラウザーの演習選択メニューで［3.1］を選択し、社員一覧に上の表の4名分のカードが表示されることを確認してください。画面幅を広げるとカードが横に並びます。4枚とも同じコンポーネントから表示され、社員ごとに内容が異なることを確認してください。
:::

![社員カードの表示前後](assets/ex03-31-compare.png){#ex03-31-compare}

::: {#ex03-31-compare-caption .caption}
社員カードの表示前後
:::

::::

:::: {#page-4 .source-page}

::: {#ex03-32-title .heading}
[演習 3.2. URLに応じて画面を切り替える]{.s001}
:::

::: {#ex03-32-task .paragraph}
React Routerを使用して、ホーム、社員一覧、ご利用案内の各画面をURLに応じて表示します。各画面のコンポーネントは用意されています。ルーティングの設定を完成させてください。
:::

::: {#ex03-32-target .exercise-target}
**修正対象ファイル**

`ex3-question/src/questions/question3_2/routes/AppRoutes.tsx`
:::

::: {#ex03-32-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト3.2節（176〜183ページ）

`ch03-basic/src/samples/sample3_2/routes/AppRoutes.tsx`

`Routes` と `Route` を読み込み、`path` と `element` でURLと画面を対応付ける方法を確認してください。
:::

::: {#ex03-32-steps-title .heading level="minor"}
作業手順
:::

::: {#ex03-32-step-a .paragraph keep-lines="true"}
**a. ルーティング用コンポーネントのインポート（AppRoutes.tsx 4行目付近）**<br>
URLに応じて画面を切り替えるため、コメント a の直後で `'react-router'` から `Routes` と `Route` を名前付きインポートしてください。
:::

::: {#ex03-32-step-b .paragraph keep-lines="true"}
**b. ホーム画面のインポートの確認（AppRoutes.tsx 9行目付近）**<br>
各ルートの `element` で使う画面を `pages` フォルダーから読み込んでいます。<br>
ホーム画面（`HomePage`）のインポートを確認してください。
:::

::: {#ex03-32-step-c .paragraph keep-lines="true"}
**c. 社員一覧画面のインポートの確認（AppRoutes.tsx 14行目付近）**<br>
社員一覧画面（`EmployeeListPage`）のインポートを確認してください。
:::

::: {#ex03-32-step-d .paragraph keep-lines="true"}
**d. ご利用案内画面のインポートの確認（AppRoutes.tsx 18行目付近）**<br>
ご利用案内画面（`GuidePage`）のインポートを確認してください。
:::

::: {#ex03-32-step-e .paragraph keep-lines="true"}
**e. ルート設定の有効化（AppRoutes.tsx 24行目付近）**<br>
コメント e の下にある `return <main` で始まる仮表示の1行を削除してください。<br>
続いて、`// return (` から最後の `// )` までを選択し、［Ctrl］＋［/］で行コメントを解除してください。`path="*"` の `Route` は案内文も含めて残してください。
:::

::: {#ex03-32-step-f .paragraph keep-lines="true"}
**f. ホーム画面のルート設定（AppRoutes.tsx 33行目付近）**<br>
`<Routes>` 内のコメント f の直後に、ホーム画面の `Route` を追加してください。`path` に空文字列 `''`、`element` にホーム画面（`HomePage`）のReact要素を指定してください。
:::

::: {#ex03-32-step-g .paragraph keep-lines="true" keep-next="1"}
**g. 社員一覧・ご利用案内のルート設定（AppRoutes.tsx 38行目付近）**<br>
コメント g の直後に、社員一覧、ご利用案内の順で `Route` を1つずつ追加してください。各 `Route` の `path` と `element` は次の表のとおりです。**既存の `path="*"` の `Route` と案内文は `</Routes>` の直前に残してください。**
:::

::: {#ex03-32-step-g-table .table}
| `path` の値 | 意味 | `element` に指定するコンポーネント |
| --- | --- | --- |
| `'employees'` | 社員一覧画面 | `EmployeeListPage` |
| `'guide'` | ご利用案内画面 | `GuidePage` |
:::

::: {#ex03-32-check-title .heading level="minor"}
動作確認
:::

::: {#ex03-32-check .paragraph}
演習の入口 `/exercise-3-2` は設定済みです。メニューで［3.2］を選択し、アドレスバーで次の表の各パスを開いてください。ホスト名とポート番号は `ex3-question` の `Local` に表示されたものを使用します。
:::

::: {#ex03-32-check-table .table}
| URLのパス | 表示される画面 |
| --- | --- |
| /exercise-3-2 | ホーム |
| /exercise-3-2/employees | 社員一覧（4名分のカード） |
| /exercise-3-2/guide | ご利用案内 |
| /exercise-3-2/unknown | 対象の画面はまだ設定されていません。 |
:::

![同じURLを開いたときの修正前後](assets/ex03-32-compare.png){#ex03-32-compare}

::: {#ex03-32-compare-caption .caption}
同じURLを開いたときの修正前後
:::

![URLと表示画面の対応](assets/ex03-32-states.png){#ex03-32-states}

::: {#ex03-32-states-caption .caption}
URLと表示画面の対応
:::

::::

:::: {#page-5 .source-page}

::: {#ex03-33-title .heading}
[演習 3.3. 共通レイアウトを作成する]{.s001}
:::

::: {#ex03-33-task .paragraph}
ホーム、社員一覧、ご利用案内で共通のヘッダー・メニュー・フッターを使用できるようにします。画面を表示する位置を指定し、既存のルートを共通レイアウトの中に組み込んでください。ヘッダー、メニュー、フッターのHTMLと装飾は用意されています。
:::

::: {#ex03-33-target .exercise-target}
**修正対象ファイル**

`ex3-question/src/questions/question3_3/layouts/MainLayout.tsx`

`ex3-question/src/questions/question3_3/routes/AppRoutes.tsx`
:::

::: {#ex03-33-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト3.3節（189〜197ページ）

`ch03-basic/src/samples/sample3_3/layouts/MainLayout.tsx`

`ch03-basic/src/samples/sample3_3/routes/AppRoutes.tsx`

`Outlet` と親ルート・子ルートの関係を確認してください。
:::

::: {#ex03-33-steps-title .heading level="minor"}
作業手順
:::

::: {#ex03-33-step-a .paragraph keep-lines="true"}
**a. Outletのインポート（MainLayout.tsx 4行目付近）**<br>
ファイルの先頭で、`'react-router'` から `Outlet` を名前付きインポートしてください。
:::

::: {#ex03-33-step-b .paragraph keep-lines="true"}
**b. Outletの配置（MainLayout.tsx 20行目付近）**<br>
メニューの終了タグ（`</nav>`）の後に、`Outlet` をJSX要素として配置してください。子ルートの画面が、メニューとフッターの間に表示されます。
:::

::: {#ex03-33-step-c .paragraph keep-lines="true"}
**c. 共通レイアウトの読み込みの確認（AppRoutes.tsx 8行目付近）**<br>
親ルートの `element` に使う共通レイアウト（`MainLayout`）が、`layouts` フォルダーから読み込まれていることを確認してください。
:::

::: {#ex03-33-step-d .paragraph keep-lines="true"}
**d. 親ルートの設定（AppRoutes.tsx 17行目付近）**<br>
コメント d の直後に、開始タグと終了タグを持つ親の `Route` を1つ追加してください。`path` は指定せず、`element` に共通レイアウト（`MainLayout`）のReact要素を指定してください。
:::

::: {#ex03-33-step-e .paragraph keep-lines="true"}
**e. 子ルートの設定（AppRoutes.tsx 21行目付近）**<br>
既存のホーム、社員一覧、ご利用案内のルートを、手順 d で定義した親ルートの内側に移動してください。ホーム画面（`HomePage`）の `path` は空文字列（`path=""`）のままにしてください。社員一覧画面（`EmployeeListPage`）の `path` は `'employees'`、ご利用案内画面（`GuidePage`）の `path` は `'guide'` のままとします。未設定のパスを表示する `path` が `'*'` のルートも同じ親ルートの内側に移動してください。
:::

::: {#ex03-33-check-title .heading level="minor"}
動作確認
:::

::: {#ex03-33-check .paragraph keep-lines="true"}
メニューで［3.3］を選択し、アドレスバーで次の3つのパスを順に開いてください。<br>
`/exercise-3-3`、`/exercise-3-3/employees`、`/exercise-3-3/guide`<br>
ヘッダー、3つのメニュー項目、フッターが残り、中央の画面だけが切り替わることを確認してください。この演習ではメニューはまだリンクになっていません。
:::

![共通レイアウトの適用前後](assets/ex03-33-compare.png){#ex03-33-compare}

::: {#ex03-33-compare-caption .caption}
共通レイアウトの適用前後
:::

::: {#ex03-33-unknown .paragraph keep-next="1"}
続けて `/exercise-3-3/unknown` を開いてください。ヘッダー、メニュー、フッターが残り、中央に「対象の画面はまだ設定されていません。」と表示されることを確認してください。
:::

![共通レイアウト内で切り替わる画面](assets/ex03-33-states.png){#ex03-33-states}

::: {#ex03-33-states-caption .caption}
共通レイアウト内で切り替わる画面
:::

::::

:::: {#page-6 .source-page}

::: {#ex03-34-title .heading}
[演習 3.4. メニューから画面を切り替える]{.s001}
:::

::: {#ex03-34-task .paragraph}
共通レイアウトのヘッダーとメニューをリンクに変更します。メニューからホーム、社員一覧、ご利用案内へ移動できるようにし、表示中の画面に対応するメニューを強調表示してください。
:::

::: {#ex03-34-target .exercise-target}
**修正対象ファイル**

`ex3-question/src/questions/question3_4/layouts/MainLayout.tsx`
:::

::: {#ex03-34-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト3.4節（202〜210ページ）

`ch03-basic/src/samples/sample3_4/layouts/MainLayout.tsx`

`Link`、`NavLink`、`to`、`end` の指定方法を確認してください。
:::

::: {#ex03-34-steps-title .heading level="minor"}
作業手順
:::

::: {#ex03-34-step-a .paragraph keep-lines="true"}
**a. LinkとNavLinkのインポート（MainLayout.tsx 4行目付近）**<br>
既存の `'react-router'` のインポート文に、ヘッダーからホームへ移動する `Link` と、現在の画面に対応するメニュー項目を強調する `NavLink` を名前付きインポートとして追加してください。`Outlet` はそのまま残してください。
:::

::: {#ex03-34-step-b .paragraph keep-lines="true"}
**b. ヘッダーからホームへのリンク（MainLayout.tsx 14行目付近）**<br>
ヘッダーの表示文字列 `'社員管理システム'` を `Link` 要素で囲ってください。`Link` の `to` に `'/exercise-3-4'`、`className` に `'text-reset text-decoration-none'` を指定してください。
:::

::: {#ex03-34-step-c .paragraph keep-lines="true" keep-next="1"}
**c. メニューのリンク化（MainLayout.tsx 21行目付近）**<br>
3つのメニュー項目を `NavLink` に変更し、各 `NavLink` の `className` に `'nav-link'` を指定してください。表示文字列と `to` の値は次のとおりです。
:::

::: {#ex03-34-step-c-table .table}
| 表示文字列 | 意味 | `to` の値 |
| --- | --- | --- |
| `'ホーム'` | ホーム画面へ移動 | `'/exercise-3-4'` |
| `'社員一覧'` | 社員一覧画面へ移動 | `'/exercise-3-4/employees'` |
| `'ご利用案内'` | ご利用案内画面へ移動 | `'/exercise-3-4/guide'` |
:::

::: {#ex03-34-step-d .paragraph keep-lines="true"}
**d. ホームの一致条件（MainLayout.tsx 27行目付近）**<br>
表示文字列が `'ホーム'` の `NavLink` に `end` 属性を指定してください。社員一覧・ご利用案内の画面でホームが強調されないようにします。
:::

::: {#ex03-34-check-title .heading level="minor"}
動作確認
:::

::: {#ex03-34-check .paragraph}
ブラウザーの演習選択メニューで［3.4］を選択し、システム内の［社員一覧］、［ご利用案内］、ヘッダーの［社員管理システム］の順にクリックしてください。対応する画面へ移動し、それぞれ社員一覧、ご利用案内、ホームだけが青地に白文字で表示されることを確認してください。システム内のリンクではページ全体を再読み込みせずに画面が切り替わります。画面上部の演習選択メニューとは区別してください。
:::

![社員一覧を選択したときの修正前後](assets/ex03-34-compare.png){#ex03-34-compare}

::: {#ex03-34-compare-caption .caption}
社員一覧を選択したときの修正前後
:::

![メニューと選択状態の変化](assets/ex03-34-states.png){#ex03-34-states}

::: {#ex03-34-states-caption .caption}
メニューと選択状態の変化
:::

::::

:::: {#page-7 .source-page}

::: {#ex03-35-title .heading}
[演習 3.5. 社員番号をURLから取得する]{.s001}
:::

::: {#ex03-35-task .paragraph}
社員カードの［詳細］をクリックすると、社員番号を含むURLへ移動するようにします。詳細画面にはURLから取得した社員番号を表示してください。詳細画面から一覧に戻る［社員一覧へ戻る］リンクは用意してあります。この演習では社員データの検索は行いません。
:::

::: {#ex03-35-target .exercise-target}
**修正対象ファイル**

`ex3-question/src/questions/question3_5/routes/AppRoutes.tsx`

`ex3-question/src/questions/question3_5/components/EmployeeCard.tsx`

`ex3-question/src/questions/question3_5/pages/EmployeeDetailPage.tsx`
:::

::: {#ex03-35-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト3.5節（216〜226ページ）

`ch03-basic/src/samples/sample3_5/routes/AppRoutes.tsx`

`ch03-basic/src/samples/sample3_5/components/ProductCard.tsx`

`ch03-basic/src/samples/sample3_5/pages/ProductDetailPage.tsx`

商品番号を含むルート、カードから詳細画面へのリンク、`useParams()` によるURLパラメータの取得方法、一覧画面への戻りリンクを確認してください。
:::

::: {#ex03-35-steps-title .heading level="minor"}
作業手順
:::

::: {#ex03-35-step-a .paragraph keep-lines="true"}
**a. 社員詳細画面のインポートの確認（AppRoutes.tsx 9行目付近）**<br>
社員詳細画面（`EmployeeDetailPage`）が `'../pages/EmployeeDetailPage'` から読み込まれていることを確認してください。
:::

::: {#ex03-35-step-b .paragraph keep-lines="true"}
**b. 詳細画面のルート設定（AppRoutes.tsx 22行目付近）**<br>
共通レイアウト内で `path` が `'*'` のルートの直前に、社員詳細画面の子ルートを追加してください。追加する子ルートの `path` に `'employees/:id'`、`element` に社員詳細画面（`EmployeeDetailPage`）のReact要素を指定してください。
:::

::: {#ex03-35-step-c .paragraph keep-lines="true"}
**c. Linkのインポートの確認（EmployeeCard.tsx 4行目付近）**<br>
詳細画面へのリンクに使う `Link` が `'react-router'` から名前付きインポートされていることを確認してください。
:::

::: {#ex03-35-step-d .paragraph keep-lines="true"}
**d. 詳細リンクの設定（EmployeeCard.tsx 23行目付近）**<br>
カードの［詳細］ボタンを `Link` 要素に置き換えてください。`to` には、Propsで受け取った社員番号（`id`）を含むURLをテンプレートリテラルで設定してください。移動先は `/exercise-3-5/employees/社員番号` の形式です（例 `'/exercise-3-5/employees/101'`）。表示文字列 `'詳細'` と既存の装飾クラスを維持してください。
:::

::: {#ex03-35-step-e .paragraph keep-lines="true"}
**e. useParamsのインポート（EmployeeDetailPage.tsx 4行目付近）**<br>
既存の `'react-router'` のインポート文に、URLパラメータを取得するフック（`useParams`）を名前付きインポートとして追加してください。
:::

::: {#ex03-35-step-f .paragraph keep-lines="true"}
**f. URLパラメータの取得（EmployeeDetailPage.tsx 11行目付近）**<br>
関数コンポーネント内で `useParams()` を呼び出し、戻り値から分割代入で社員番号（`id`）を取得してください。
:::

::: {#ex03-35-step-g .paragraph keep-lines="true"}
**g. 社員番号の表示（EmployeeDetailPage.tsx 18行目付近）**<br>
社員番号欄の仮の文字列 `'未設定'` を、取得した社員番号（`id`）の値を表示するJSXの式に置き換えてください。
:::

::: {#ex03-35-step-h .paragraph keep-lines="true"}
**h. 社員一覧へ戻るリンクの確認（EmployeeDetailPage.tsx 23行目付近）**<br>
詳細画面から一覧に戻れるよう、［社員一覧へ戻る］を `Link` で用意してあります。`to` に `'/exercise-3-5/employees'` が指定されていることを確認してください。
:::

::: {#ex03-35-check-title .heading level="minor" keep-next="1"}
動作確認
:::

::: {#ex03-35-check .paragraph}
ブラウザーの演習選択メニューで［3.5］を選択し、システム内の［社員一覧］を開いてください。田中 太郎の［詳細］をクリックすると `/exercise-3-5/employees/101` に移動し、「社員番号：101」と表示されることを確認してください。［社員一覧へ戻る］で一覧へ戻り、鈴木 花子の［詳細］をクリックすると `/exercise-3-5/employees/102` に移動し、「社員番号：102」と表示されることを確認してください。
:::

![同じ詳細操作の修正前後](assets/ex03-35-compare.png){#ex03-35-compare}

::: {#ex03-35-compare-caption .caption}
同じ詳細操作の修正前後
:::

![異なる社員番号の詳細画面](assets/ex03-35-states.png){#ex03-35-states}

::: {#ex03-35-states-caption .caption}
異なる社員番号の詳細画面
:::

::::

:::: {#page-8 .source-page}

::: {#ex03-36-title .heading}
[演習 3.6. 登録ボタンから社員一覧へ移動する]{.s001}
:::

::: {#ex03-36-task .paragraph}
登録画面の［登録］を押すと、`'(仮)登録処理が行われました'` というアラートが表示されます。実装前に「動作確認」の修正前の手順を試し、`useNavigate()` を使って、アラートを閉じた後に社員一覧へ戻る処理を追加してください。
:::

::: {#ex03-36-target .exercise-target}
**修正対象ファイル**

`ex3-question/src/questions/question3_6/pages/EmployeeRegisterPage.tsx`
:::

::: {#ex03-36-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト3.6節（232〜241ページ）

`ch03-basic/src/samples/sample3_6/routes/AppRoutes.tsx`

`ch03-basic/src/samples/sample3_6/pages/ProductListPage.tsx`

`ch03-basic/src/samples/sample3_6/pages/ProductRegisterPage.tsx`

登録画面のルート、一覧画面の登録リンク、`useNavigate()` を使ったイベント処理、キャンセル用の `Link` を確認してください。
:::

::: {#ex03-36-check-files .paragraph keep-lines="true"}
手順 a〜c では次の2ファイルを開いて確認します。変更は不要です。<br>
`ex3-question/src/questions/question3_6/routes/AppRoutes.tsx`<br>
`ex3-question/src/questions/question3_6/pages/EmployeeListPage.tsx`
:::

::: {#ex03-36-steps-title .heading level="minor"}
作業手順
:::

::: {#ex03-36-step-a .paragraph keep-lines="true"}
**a. 社員登録画面のパスの確認（AppRoutes.tsx 19行目付近）**<br>
共通レイアウトの子ルートで、社員登録画面の `path` が `'employees/new'` であることを確認してください。
:::

::: {#ex03-36-step-b .paragraph keep-lines="true"}
**b. 社員登録画面のコンポーネントの確認（AppRoutes.tsx 22行目付近）**<br>
`element` に社員登録画面（`EmployeeRegisterPage`）のReact要素が指定されていることを確認してください。
:::

::: {#ex03-36-step-c .paragraph keep-lines="true"}
**c. 社員登録画面へのリンクの確認（EmployeeListPage.tsx 18行目付近）**<br>
社員一覧から登録画面を開けるよう、［社員登録］を `Link` で用意してあります。`to` に `'/exercise-3-6/employees/new'` が指定されていることを確認してください。
:::

::: {#ex03-36-step-d .paragraph keep-lines="true"}
**d. useNavigateのインポート（EmployeeRegisterPage.tsx 4行目付近）**<br>
既存の `'react-router'` のインポート文に、イベント処理から画面を移動するためのフック（`useNavigate`）を名前付きインポートとして追加してください。
:::

::: {#ex03-36-step-e .paragraph keep-lines="true"}
**e. 画面遷移用の関数の取得（EmployeeRegisterPage.tsx 11行目付近）**<br>
関数コンポーネント内で `useNavigate()` を呼び出し、戻り値を画面遷移用の関数（`navigate`）として定数に格納してください。
:::

::: {#ex03-36-step-f .paragraph keep-lines="true"}
**f. アラートを閉じた後の画面遷移（EmployeeRegisterPage.tsx 18行目付近）**<br>
登録ボタンの処理を行う関数（`handleRegister`）で、既存の `alert()` に続けて、画面遷移用の関数（`navigate`）を呼び出してください。引数に `'/exercise-3-6/employees'` を指定してください。
:::

::: {#ex03-36-step-g .paragraph keep-lines="true"}
**g. 登録ボタンのイベント設定の確認（EmployeeRegisterPage.tsx 29行目付近）**<br>
［登録］ボタンの `onClick` に、登録ボタンの処理を行う関数（`handleRegister`）が指定されていることを確認してください。
:::

::: {#ex03-36-step-h .paragraph keep-lines="true"}
**h. キャンセル用リンクの確認（EmployeeRegisterPage.tsx 34行目付近）**<br>
登録を取り消して一覧に戻れるよう、［キャンセル］を `Link` で用意してあります。`to` に `'/exercise-3-6/employees'` が指定されていることを確認してください。
:::

::: {#ex03-36-check-title .heading level="minor" keep-next="2"}
動作確認
:::

::: {#ex03-36-check .paragraph keep-lines="true"}
**修正前**<br>
演習選択メニューで［3.6］を選び、［社員一覧］の［社員登録］から登録画面を開いてください。［登録］を押してアラートを表示し、［OK］で閉じてください。登録画面（`/exercise-3-6/employees/new`）のままであることを確認します。
:::

::: {#ex03-36-check-after .paragraph keep-lines="true"}
**修正後**<br>
同じ操作を行い、アラートを閉じた後に社員一覧（`/exercise-3-6/employees`）に戻ることを確認してください。仮の登録なので、社員数は4件のままです。再度［社員登録］を開き、［キャンセル］を押すとアラートを表示せずに社員一覧へ戻ることも確認します。
:::

![登録ボタンのアラートを閉じた後の修正前後](assets/ex03-36-compare.png){#ex03-36-compare}

::: {#ex03-36-compare-caption .caption}
登録ボタンのアラートを閉じた後の修正前後
:::

![登録時のアラートとキャンセルによる画面遷移](assets/ex03-36-states.png){#ex03-36-states}

::: {#ex03-36-states-caption .caption}
登録時のアラートとキャンセルによる画面遷移
:::

::::
