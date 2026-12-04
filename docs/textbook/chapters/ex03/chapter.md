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
第2章に引き続き、社員管理システムを作成します。第3章では、社員一覧を氏名・部署・社員番号を表示するカード形式にし、複数の画面を持つSPAへ発展させます。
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
この章では用意された社員データを使用します。データの取得・登録は行いません。
:::

::: {#ex03-time-title .heading}
[予想所要時間]{.s001}
:::

::: {#ex03-time-31 .paragraph}
● 演習3.1　15分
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
合計：約75分
:::

::: {#ex03-setup-title .heading}
[使用するプロジェクトと準備]{.s001}
:::

::: {#ex03-setup-projects .paragraph}
この章では、問題用プロジェクト `ex3-question` を使用します。研修開始時に登録したワークスペースに、次の2つのプロジェクトが表示されていることを確認してください。前の章の開発サーバーが起動中の場合は停止してください。

● `ex3-question`：受講者が演習を行うための問題用プロジェクト

● `ex3-sample`：演習の完成コードを収めた、講師の解説用プロジェクト
:::

::: {#ex03-setup-tree .code code-label="演習用プロジェクトの構成" example="true"}
```text
ex3-question/
├─ package.json        ← 受講者はこのフォルダーで npm install
├─ package-lock.json
├─ index.html
└─ src/

ex3-sample/
├─ package.json        ← 講師は解説時にこちらで npm install
├─ package-lock.json
├─ index.html
└─ src/
```
:::

::: {#ex03-setup-terminal .paragraph numbered="true"}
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
※実行ボタンで起動できない場合は、エラーを確認したうえで `ex3-question` のターミナルで `npm run dev` を実行してください。PowerShellでnpm.ps1の実行が制限される場合は `npm.cmd run dev` を使用します。
:::

::: {#ex03-setup-reference-note .paragraph}
各演習の「参考サンプル」には、メインテキストの講義で使用したファイルを記載しています。講義用のソースコードを参考に、`ex3-question` を編集してください。`ex3-sample` は演習の解答・解説用です。演習中の参照先ではありません。講師が解説時に使用する場合は、`ex3-sample` のターミナルで初回のみ `npm install` を実行し、同プロジェクトの［Npm スクリプト］から `dev` を実行します。
:::

::: {#ex03-setup-procedure .paragraph}
ブラウザーの演習選択メニューから対象の演習を選択し、`ex3-question` の修正対象ファイルを開いてください。問題文と同じ記号（a.、b.、c. …）のコメントに沿って作業し、保存してください。演習の動作確認には `ex3-question` の開発サーバーのURLを使用します。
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
社員一覧画面を、社員1名分の情報を表示する社員カードと、そのカードを並べる社員一覧に分割します。Propsで社員ごとの情報を渡し、4名分のカードを表示してください。
:::

::: {#ex03-31-target .exercise-target}
**修正対象ファイル**

`ex3-question/src/questions/question3_1/components/EmployeeCard.tsx`

`ex3-question/src/questions/question3_1/pages/EmployeeListPage.tsx`
:::

::: {#ex03-31-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト3.1節（166〜176ページ）

`ch03-basic/src/components/ProductCard.tsx`

`ch03-basic/src/components/Sample3_1.tsx`

商品カードのPropsの型定義・受け取り方と、親コンポーネントから配列の値を渡す方法を確認してください。
:::

::: {#ex03-31-steps-title .heading level="minor"}
作業手順
:::

::: {#ex03-31-step-a .paragraph keep-lines="true"}
**a. Propsの型の定義（EmployeeCard.tsx）**<br>
型エイリアス `EmployeeCardProps` を定義し、`id`（number型）、`name`（string型）、`department`（string型）の3つのプロパティを指定してください。
:::

::: {#ex03-31-step-b .paragraph keep-lines="true"}
**b. Propsの受け取り（EmployeeCard.tsx）**<br>
関数 `EmployeeCard` の引数で `EmployeeCardProps` 型のPropsを受け取り、分割代入で `id`、`name`、`department` を取り出してください。
:::

::: {#ex03-31-step-c .paragraph keep-lines="true"}
**c. 社員カードの表示（EmployeeCard.tsx）**<br>
カード内の氏名、部署、社員番号の「未設定」を、受け取ったPropsの値に置き換えてください。
:::

::: {#ex03-31-step-d .paragraph keep-lines="true"}
**d. 社員データの確認（EmployeeListPage.tsx）**<br>
配列 `employees` に第2章と同じ4名分の社員情報が定義されていることを確認してください。
:::

::: {#ex03-31-step-e .paragraph keep-lines="true"}
**e. 子コンポーネントの読み込み（EmployeeListPage.tsx）**<br>
`EmployeeCard.tsx` の `EmployeeCard` をインポートしてください。
:::

::: {#ex03-31-step-f .paragraph keep-lines="true"}
**f. 社員カードの配置（EmployeeListPage.tsx）**<br>
`map()` を使用し、`employees` の各要素に対して `EmployeeCard` を1つずつ配置してください。各カードのProps `id`、`name`、`department` に社員情報を渡し、`key` に社員番号を指定してください。
:::

::: {#ex03-31-check-title .heading level="minor"}
動作確認
:::

::: {#ex03-31-check .paragraph}
穴埋め問題のメニューから［3.1］を選択し、社員一覧に4名分のカードが表示されることを確認してください。
:::

![社員カードの表示前後](assets/ex03-31-compare.png){#ex03-31-compare}

::: {#ex03-31-compare-caption .caption}
社員カードの表示前後
:::

::: {#ex03-31-check-table .table}
| 社員番号 | 氏名 | 部署 |
| --- | --- | --- |
| 101 | 田中 太郎 | 開発部 |
| 102 | 鈴木 花子 | 総務部 |
| 103 | 佐藤 健一 | 営業部 |
| 104 | 伊藤 美咲 | 開発部 |
:::

::: {#ex03-31-note .paragraph}
画面幅を広げるとカードが横に並びます。4枚とも同じコンポーネントから表示され、社員ごとに内容が異なることを確認してください。
:::

::::

:::: {#page-4 .source-page}

::: {#ex03-32-title .heading}
[演習 3.2. URLに応じて画面を切り替える]{.s001}
:::

::: {#ex03-32-task .paragraph}
React Routerを使用して、ホーム、社員一覧、ご利用案内の各画面をURLに応じて表示します。画面コンポーネントは作成済みです。ルーティングの設定を完成させてください。
:::

::: {#ex03-32-target .exercise-target}
**修正対象ファイル**

`ex3-question/src/questions/question3_2/routes/AppRoutes.tsx`
:::

::: {#ex03-32-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト3.2節（186〜193ページ）

`ch03-basic/src/samples/sample3_2/routes/AppRoutes.tsx`

商品一覧画面・ご利用案内画面を `Route` の `path` と `element` で対応付ける方法を確認してください。
:::

::: {#ex03-32-steps-title .heading level="minor"}
作業手順
:::

::: {#ex03-32-step-a .paragraph keep-lines="true"}
**a. 画面コンポーネントの確認（AppRoutes.tsx）**<br>
`pages` フォルダーに `HomePage.tsx`、`EmployeeListPage.tsx`、`GuidePage.tsx` があることを確認してください。`HomePage` はインポート済みです。
:::

::: {#ex03-32-step-b .paragraph keep-lines="true"}
**b. 画面コンポーネントの読み込み（AppRoutes.tsx）**<br>
`EmployeeListPage` と `GuidePage` をインポートしてください。
:::

::: {#ex03-32-step-c .paragraph keep-lines="true"}
**c. ルートの追加（AppRoutes.tsx）**<br>
`Routes` の中に、次の2つのルートを追加してください。`path` と `element` を指定し、対応する画面のReact要素を表示するようにしてください。

- `employees`：`EmployeeListPage`
- `guide`：`GuidePage`
:::

::: {#ex03-32-check-title .heading level="minor"}
動作確認
:::

::: {#ex03-32-check .paragraph}
穴埋め問題のメニューから［3.2］を選択してください。ブラウザーのアドレスバーを使用し、次の3つのパスを直接開いてください。ホスト名とポート番号は、穴埋め問題の開発サーバーに表示されたものを使用します。
:::

![同じURLを開いたときの修正前後](assets/ex03-32-compare.png){#ex03-32-compare}

::: {#ex03-32-compare-caption .caption}
同じURLを開いたときの修正前後
:::

![URLと表示画面の対応](assets/ex03-32-states.png){#ex03-32-states}

::: {#ex03-32-states-caption .caption}
URLと表示画面の対応
:::

::: {#ex03-32-check-table .table}
| URLのパス | 表示される画面 |
| --- | --- |
| `/exercise-3-2` | ホーム |
| `/exercise-3-2/employees` | 社員一覧（4名のカード） |
| `/exercise-3-2/guide` | ご利用案内 |
:::

::::

:::: {#page-5 .source-page}

::: {#ex03-33-title .heading}
[演習 3.3. 共通レイアウトを作成する]{.s001}
:::

::: {#ex03-33-task .paragraph}
ホーム、社員一覧、ご利用案内で共通のヘッダー・メニュー・フッターを使用できるようにします。各画面の内容は変更せず、共通レイアウトの中に表示してください。
:::

::: {#ex03-33-target .exercise-target}
**修正対象ファイル**

`ex3-question/src/questions/question3_3/layouts/MainLayout.tsx`

`ex3-question/src/questions/question3_3/routes/AppRoutes.tsx`
:::

::: {#ex03-33-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト3.3節（197〜210ページ）

`ch03-basic/src/samples/sample3_3/layouts/MainLayout.tsx`

`ch03-basic/src/samples/sample3_3/routes/AppRoutes.tsx`

共通レイアウトの `Outlet` と、親ルート・子ルートの関係を確認してください。
:::

::: {#ex03-33-steps-title .heading level="minor"}
作業手順
:::

::: {#ex03-33-step-a .paragraph keep-lines="true"}
**a. 共通レイアウトの確認（MainLayout.tsx）**<br>
ヘッダー、メニュー、フッターが用意されていることを確認してください。メニューの項目はこの演習ではまだリンクではありません。
:::

::: {#ex03-33-step-b .paragraph keep-lines="true"}
**b. 画面の表示位置の指定（MainLayout.tsx）**<br>
React Routerから `Outlet` をインポートし、メニューとフッターの間のコメントで示された位置に配置してください。
:::

::: {#ex03-33-step-c .paragraph keep-lines="true"}
**c. 共通レイアウトの読み込み（AppRoutes.tsx）**<br>
`MainLayout` をインポートしてください。
:::

::: {#ex03-33-step-d .paragraph keep-lines="true"}
**d. 親ルートと子ルートの設定（AppRoutes.tsx）**<br>
既存の3つの画面のルートが、`MainLayout` を `element` に指定した親ルートの子ルートになるように記述してください。ホームのルートは `index` に変更し、社員一覧・ご利用案内のパスはそのまま使用します。未設定のパスを表示するルートも同じ親ルートの子にしてください。
:::

::: {#ex03-33-check-title .heading level="minor"}
動作確認
:::

::: {#ex03-33-check .paragraph}
穴埋め問題のメニューから［3.3］を選択し、ブラウザーのアドレスバーから `/exercise-3-3`、`/exercise-3-3/employees`、`/exercise-3-3/guide` を順に開いてください。
:::

![共通レイアウトの適用前後](assets/ex03-33-compare.png){#ex03-33-compare}

::: {#ex03-33-compare-caption .caption}
共通レイアウトの適用前後
:::

![共通レイアウト内で切り替わる画面](assets/ex03-33-states.png){#ex03-33-states}

::: {#ex03-33-states-caption .caption}
共通レイアウト内で切り替わる画面
:::

::: {#ex03-33-note .paragraph}
どの画面にも「社員管理システム」のヘッダー、3つのメニュー項目、フッターが表示されることを確認してください。URLに応じてメニューとフッターの間の画面内容だけが変わります。この演習ではアドレスバーから移動します。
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

テキスト3.4節（211〜223ページ）

`ch03-basic/src/samples/sample3_4/layouts/MainLayout.tsx`

ヘッダーのシステム名に使う `Link`、選択中のメニューを強調する `NavLink` と `end` を確認してください。
:::

::: {#ex03-34-steps-title .heading level="minor"}
作業手順
:::

::: {#ex03-34-step-a .paragraph keep-lines="true"}
**a. LinkとNavLinkの読み込み（MainLayout.tsx）**<br>
React Routerから `Link` と `NavLink` をインポートしてください。
:::

::: {#ex03-34-step-b .paragraph keep-lines="true"}
**b. ヘッダーからホームへのリンク（MainLayout.tsx）**<br>
ヘッダーの「社員管理システム」を `Link` で表示し、移動先を `/exercise-3-4` にしてください。コメントで指定した文字色・下線のクラスを使用します。
:::

::: {#ex03-34-step-c .paragraph keep-lines="true"}
**c. メニューのリンク化（MainLayout.tsx）**<br>
3つのメニュー項目を `NavLink` に変更してください。`className` に `nav-link` を指定し、それぞれ次の移動先を指定してください。

- ホーム：`/exercise-3-4`
- 社員一覧：`/exercise-3-4/employees`
- ご利用案内：`/exercise-3-4/guide`
:::

::: {#ex03-34-step-d .paragraph keep-lines="true"}
**d. ホームの一致条件（MainLayout.tsx）**<br>
ホームの `NavLink` に `end` を指定し、社員一覧やご利用案内の表示中にホームのメニューが強調されないようにしてください。
:::

::: {#ex03-34-check-title .heading level="minor"}
動作確認
:::

::: {#ex03-34-check .paragraph}
穴埋め問題のメニューから［3.4］を選択し、システム内のメニューを操作してください。
:::

![社員一覧を選択したときの修正前後](assets/ex03-34-compare.png){#ex03-34-compare}

::: {#ex03-34-compare-caption .caption}
社員一覧を選択したときの修正前後
:::

![メニューと選択状態の変化](assets/ex03-34-states.png){#ex03-34-states}

::: {#ex03-34-states-caption .caption}
メニューと選択状態の変化
:::

::: {#ex03-34-check-table .table}
| 操作 | 期待する結果 |
| --- | --- |
| ［社員一覧］ | 社員一覧へ移動し、社員一覧だけが強調される。 |
| ［ご利用案内］ | ご利用案内へ移動し、ご利用案内だけが強調される。 |
| ヘッダーの［社員管理システム］ | ホームへ移動し、ホームだけが強調される。 |
:::

::: {#ex03-34-note .paragraph}
システム内のリンクをクリックしたとき、ページ全体を再読み込みせずに画面が切り替わることを確認してください。画面上部の演習選択メニューは演習を切り替えるためのものです。
:::

::::

:::: {#page-7 .source-page}

::: {#ex03-35-title .heading}
[演習 3.5. 社員番号をURLから取得する]{.s001}
:::

::: {#ex03-35-task .paragraph}
社員カードの［詳細］をクリックすると、社員番号を含むURLへ移動するようにします。詳細画面ではURLから取得した社員番号を表示してください。この演習では社員データの検索は行いません。
:::

::: {#ex03-35-target .exercise-target}
**修正対象ファイル**

`ex3-question/src/questions/question3_5/routes/AppRoutes.tsx`

`ex3-question/src/questions/question3_5/components/EmployeeCard.tsx`

`ex3-question/src/questions/question3_5/pages/EmployeeDetailPage.tsx`
:::

::: {#ex03-35-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト3.5節（224〜239ページ）

`ch03-basic/src/samples/sample3_5/routes/AppRoutes.tsx`

`ch03-basic/src/samples/sample3_5/components/ProductCard.tsx`

`ch03-basic/src/samples/sample3_5/pages/ProductDetailPage.tsx`

商品番号を含むルート、商品カードから詳細画面へのリンク、`useParams()` で商品番号を取得する方法を確認してください。
:::

::: {#ex03-35-steps-title .heading level="minor"}
作業手順
:::

::: {#ex03-35-step-a .paragraph keep-lines="true"}
**a. 詳細画面のルート設定（AppRoutes.tsx）**<br>
`EmployeeDetailPage` をインポートし、共通レイアウトの子ルートとして詳細画面のルートを追加してください。`path` は `employees/:id`、`element` には `EmployeeDetailPage` のReact要素を指定します。
:::

::: {#ex03-35-step-b .paragraph keep-lines="true"}
**b. 詳細リンクの設定（EmployeeCard.tsx）**<br>
React Routerから `Link` をインポートし、カードの［詳細］ボタンを `Link` に変更してください。Propsで受け取った `id` を使用して、移動先を `/exercise-3-5/employees/社員番号` の形式にしてください。既存のボタンの装飾クラスは維持します。
:::

::: {#ex03-35-step-c .paragraph keep-lines="true"}
**c. URLパラメータの取得（EmployeeDetailPage.tsx）**<br>
React Routerから `useParams` をインポートし、関数コンポーネントの中で呼び出してください。戻り値から分割代入で `id` を取り出します。
:::

::: {#ex03-35-step-d .paragraph keep-lines="true"}
**d. 社員番号の表示（EmployeeDetailPage.tsx）**<br>
「社員番号：未設定」の「未設定」を、取得した `id` の値に置き換えてください。
:::

::: {#ex03-35-check-title .heading level="minor"}
動作確認
:::

::: {#ex03-35-check .paragraph}
穴埋め問題のメニューから［3.5］を選択し、システム内の［社員一覧］をクリックしてください。次の手順で異なる社員の詳細を開きます。
:::

![同じ詳細操作の修正前後](assets/ex03-35-compare.png){#ex03-35-compare}

::: {#ex03-35-compare-caption .caption}
同じ詳細操作の修正前後
:::

![異なる社員番号の詳細画面](assets/ex03-35-states.png){#ex03-35-states}

::: {#ex03-35-states-caption .caption}
異なる社員番号の詳細画面
:::

::: {#ex03-35-check-table .table}
| 操作 | 期待する結果 |
| --- | --- |
| 田中 太郎の［詳細］ | `/exercise-3-5/employees/101` に移動し、社員番号：101と表示される。 |
| ［社員一覧へ戻る］ | `/exercise-3-5/employees` に戻る。 |
| 鈴木 花子の［詳細］ | `/exercise-3-5/employees/102` に移動し、社員番号：102と表示される。 |
:::

::: {#ex03-35-note .paragraph}
詳細画面には社員番号だけを表示します。社員情報を取得して表示する処理は、後続の章で扱います。
:::

::::

:::: {#page-8 .source-page}

::: {#ex03-36-title .heading}
[演習 3.6. 登録ボタンから社員一覧へ移動する]{.s001}
:::

::: {#ex03-36-task .paragraph}
社員登録画面の［登録］ボタンをクリックした際に、イベントハンドラーから社員一覧画面へ移動できるようにします。今回は登録処理を実装せず、useNavigateを使用した画面遷移のみを確認します。
:::

::: {#ex03-36-target .exercise-target}
**修正対象ファイル**

`ex3-question/src/questions/question3_6/pages/EmployeeRegisterPage.tsx`
:::

::: {#ex03-36-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト3.6節（240〜254ページ）

`ch03-basic/src/samples/sample3_6/pages/ProductRegisterPage.tsx`

登録ボタンのイベントハンドラー内で `useNavigate()` から取得した関数を呼び出す方法と、キャンセル用の `Link` を確認してください。
:::

::: {#ex03-36-steps-title .heading level="minor"}
作業手順
:::

::: {#ex03-36-step-a .paragraph keep-lines="true"}
**a. 登録画面の確認（EmployeeRegisterPage.tsx）**<br>
社員一覧の［社員登録］リンク、登録画面へのルート、登録画面の［キャンセル］リンクは実装済みです。`handleRegister` が［登録］ボタンのクリックイベントに指定されていることを確認してください。
:::

::: {#ex03-36-step-b .paragraph keep-lines="true"}
**b. useNavigateの読み込み（EmployeeRegisterPage.tsx）**<br>
React Routerから `useNavigate` をインポートしてください。
:::

::: {#ex03-36-step-c .paragraph keep-lines="true"}
**c. 画面遷移用の関数の取得（EmployeeRegisterPage.tsx）**<br>
関数コンポーネントの中で `useNavigate()` を呼び出し、戻り値を変数 `navigate` に格納してください。
:::

::: {#ex03-36-step-d .paragraph keep-lines="true"}
**d. 登録ボタンによる画面遷移（EmployeeRegisterPage.tsx）**<br>
`handleRegister` の中で `navigate` を呼び出し、`/exercise-3-6/employees` へ移動するようにしてください。
:::

::: {#ex03-36-check-title .heading level="minor"}
動作確認
:::

::: {#ex03-36-check .paragraph}
穴埋め問題のメニューから［3.6］を選択し、システム内の［社員一覧］を開いてください。［社員登録］をクリックし、登録画面で次の操作を確認してください。
:::

![登録ボタンを押したときの修正前後](assets/ex03-36-compare.png){#ex03-36-compare}

::: {#ex03-36-compare-caption .caption}
登録ボタンを押したときの修正前後
:::

![登録・キャンセルによる画面遷移](assets/ex03-36-states.png){#ex03-36-states}

::: {#ex03-36-states-caption .caption}
登録・キャンセルによる画面遷移
:::

::: {#ex03-36-check-table .table}
| 操作 | 期待する結果 |
| --- | --- |
| ［社員登録］ | `/exercise-3-6/employees/new` に移動する。 |
| ［登録］ | `/exercise-3-6/employees` に戻る。 |
| 再度［社員登録］→［キャンセル］ | 社員一覧へ戻る。 |
:::

::: {#ex03-36-note .paragraph}
登録処理は行っていないため、社員一覧の件数は4件のままです。新しい社員情報が追加されないことを確認してください。
:::

::::
