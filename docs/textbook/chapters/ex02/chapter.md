:::: {#page-1 .source-page}

::: {#ex02-chapter-number .paragraph}
2
:::

::: {#ex02-chapter-title .heading}
第2章 Reactによる画面表示と入力処理
:::

::: {#ex02-goals-title .heading}
演習の目標
:::

::: {#ex02-goal-jsx .paragraph}
◼ JSXで値と属性を指定できる
:::

::: {#ex02-goal-state .paragraph}
◼ 画面操作に応じてstateと表示を更新できる
:::

::: {#ex02-goal-list .paragraph}
◼ 配列データを一覧に表示できる
:::

::: {#ex02-goal-form .paragraph}
◼ フォームの入力値とstateを連動できる
:::

::::

:::: {#page-2 .source-page}

::: {#ex02-overview-title .heading}
[演習の概要]{.s001}
:::

::: {#ex02-overview .paragraph}
演習ガイドでは社員管理システムを作成します。第2章で実装する画面と機能は次のとおりです。
:::

::: {#ex02-overview-profile .paragraph}
● トップ画面と社員情報画面にデータを表示し、画像のパスや文字色を指定する。
:::

::: {#ex02-overview-interactions .paragraph}
● 勤務先に応じてプロフィール画像と出勤場所を切り替え、社員の選択、在席・離席の状態や離席回数を画面に反映する。
:::

::: {#ex02-overview-list-form .paragraph}
● 社員一覧の行を配列から生成して選択できるようにし、社員登録フォームの入力内容を確認欄に反映する。
:::

::: {#ex02-time-title .heading}
[予想所要時間]{.s001}
:::

::: {#ex02-time-21 .paragraph}
● 演習2.1　5分
:::

::: {#ex02-time-22 .paragraph}
● 演習2.2　10分
:::

::: {#ex02-time-23 .paragraph}
● 演習2.3　15分
:::

::: {#ex02-time-24 .paragraph}
● 演習2.4　15分
:::

::: {#ex02-time-25 .paragraph}
● 演習2.5　20分
:::

::: {#ex02-time-26 .paragraph}
● 演習2.6　15分
:::

::: {#ex02-time-27 .paragraph}
● 演習2.7　20分
:::

::: {#ex02-time-total .paragraph}
合計：約100分
:::

::: {#ex02-setup-title .heading}
[使用するプロジェクトと準備]{.s001}
:::

::: {#ex02-setup-projects .paragraph}
この章では、問題用プロジェクト `ex2-question` を使用します。研修開始時に登録したワークスペースに、`ex2-question` が表示されていることを確認してください。前の章の開発サーバーが起動中の場合は停止してください。
:::

::: {#ex02-setup-tree .code code-label="演習用プロジェクトの構成" example="true"}
```text
ex2-question/          ← このフォルダーで npm install
├─ package.json
├─ package-lock.json
├─ index.html
└─ src/
```
:::

::: {#ex02-setup-terminal .paragraph numbered="true" keep-next="1"}
1．エクスプローラーの `ex2-question` を右クリックし、［統合ターミナルで開く］を選択してください。ターミナルのパスの末尾が `ex2-question` であることを確認し、次のコマンドを実行してください。
:::

::: {#ex02-setup-commands .code}
```powershell
npm install
```
:::

::: {#ex02-setup-urls .paragraph}
2．インストールが完了し、`ex2-question` の直下に `node_modules` があることを確認してください。

3．［Npm スクリプト］で `ex2-question` の `package.json` を展開し、`dev`（右側に `vite` と表示される行）の［▷］をクリックしてください。ターミナルの `Local` に表示されたURLをブラウザーで開きます。すでに起動している場合は、新たに起動する必要はありません。
:::

::: {#ex02-setup-dev-fallback .paragraph}
※実行ボタンで起動できない場合は、エラーを確認したうえで `ex2-question` のターミナルで `npm run dev` を実行してください。
:::

::: {#ex02-setup-reference-note .paragraph}
各演習の「参考サンプル」には、メインテキストの講義で使用したファイルを記載しています。講義用のソースコードを参考に、`ex2-question` を編集してください。
:::

::: {#ex02-setup-procedure .paragraph}
ブラウザーの演習選択メニューから対象の演習を選択し、`ex2-question` の修正対象ファイルを開いてください。問題文と同じ記号（a.、b.、c. …）のコメントに沿って作業し、保存してください。演習の動作確認には `ex2-question` の開発サーバーのURLを使用します。見出しの行番号は、配布時の問題版で指示コメントが始まる行を示します。
:::

::::

:::: {#page-3 .source-page}

::: {#ex02-21-title .heading}
[演習 2.1. 社員管理システムのトップ画面を作る]{.s001}
:::

::: {#ex02-21-task .paragraph}
社員管理システムのトップ画面を作成します。システム名と案内文を定数として定義し、その値をJSXで表示してください。
:::

::: {#ex02-21-target .exercise-target}
**修正対象ファイル**

`ex2-question/src/components/Q2_1.tsx`
:::

::: {#ex02-21-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト2.1節（58〜61ページ）

`ch01-setup/src/App.tsx`

関数コンポーネント内で定数を定義し、その値をJSXで表示する方法を確認してください。
:::

::: {#ex02-21-steps-title .heading level="minor"}
作業手順
:::

::: {#ex02-21-step-a .paragraph keep-lines="true" keep-next="1"}
**a. 表示する値の定義（Q2_1.tsx 4行目付近）**<br>
システム名（`systemName`）の定数を文字列 `'社員管理システム'`、案内文（`guideMessage`）の定数を文字列 `'社員情報と勤怠状況を確認できます。'` で初期化してください。
:::

::: {#ex02-21-definitions .table}
| 定数名 | 意味 | 初期値 |
| --- | --- | --- |
| `systemName` | システム名 | `'社員管理システム'` |
| `guideMessage` | 案内文 | `'社員情報と勤怠状況を確認できます。'` |
:::

::: {#ex02-21-step-b .paragraph keep-lines="true"}
**b. システム名の表示（Q2_1.tsx 11行目付近）**<br>
`<main>` の中に `<h1>` 要素を作成し、システム名（`systemName`）の値をJSXの式で表示してください。
:::

::: {#ex02-21-step-c .paragraph keep-lines="true"}
**c. 案内文の表示（Q2_1.tsx 14行目付近）**<br>
`<h1>` の下に `<p>` 要素を作成し、案内文（`guideMessage`）の値をJSXの式で表示してください。
:::

::: {#ex02-21-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-21-check .paragraph}
ブラウザーで［2.1 社員管理システムのトップ画面を作る］を選択してください。見出しに「社員管理システム」、案内文に「社員情報と勤怠状況を確認できます。」と表示されることを確認してください。
:::

![トップ画面の修正前と修正後](assets/ex02-21-comparison.png){#ex02-21-comparison}

::::

:::: {#page-4 .source-page}

::: {#ex02-22-title .heading}
[演習 2.2. プロフィール画面に社員情報を表示する]{.s001}
:::

::: {#ex02-22-task .paragraph}
社員情報画面に、氏名・部署・出勤場所・プロフィール画像を表示します。社員情報をオブジェクトにまとめ、その値をJSXの表示内容やHTML要素の属性に指定してください。
:::

::: {#ex02-22-target .exercise-target}
**修正対象ファイル**

`ex2-question/src/components/Q2_2.tsx`
:::

::: {#ex02-22-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト2.2節（67〜74ページ）

`ch02-basic/src/components/Sample2_2.tsx`

オブジェクトの定義とプロパティの参照、画像の `src`・`alt`、`className` にJavaScriptの値を指定する方法を確認してください。
:::

::: {#ex02-22-steps-title .heading level="minor"}
作業手順
:::

::: {#ex02-22-step-a .paragraph keep-lines="true"}
**a. 社員情報の定義（Q2_2.tsx 4行目付近）**<br>
定数 `employee` を宣言し、次のプロパティを持つオブジェクトで初期化してください。
:::

::: {#ex02-22-employee-data .table}
| プロパティ名 | 意味 | 値 |
| --- | --- | --- |
| `name` | 氏名 | `'田中 太郎'` |
| `department` | 部署 | `'開発部'` |
| `workLocation` | 出勤場所 | `'新宿オフィス'` |
| `photoUrl` | プロフィール画像のパス | `'/images/photo2.png'` |
| `workLocationClass` | 出勤場所の文字色・太さを指定するクラス | `'text-primary fw-bold'` |
:::

::: {#ex02-22-step-b .paragraph keep-lines="true"}
**b. プロフィール画像の設定（Q2_2.tsx 14行目付近）**<br>
`<img>` の `src` に画像のパス（`employee.photoUrl`）、`alt` に氏名（`employee.name`）を、JSXの式を使って指定してください。
:::

::: {#ex02-22-step-c .paragraph keep-lines="true"}
**c. 氏名と部署の表示（Q2_2.tsx 20行目付近）**<br>
氏名（`employee.name`）と部署（`employee.department`）の2つの `<p>` 要素について、仮の文字列 `'未設定'` を、それぞれのプロパティの値を表示するJSXの式に置き換えてください。
:::

::: {#ex02-22-step-d .paragraph keep-lines="true"}
**d. 出勤場所の表示と文字色の設定（Q2_2.tsx 27行目付近）**<br>
出勤場所を表示する `<p>` 要素に、次の2つの処理を記述してください。<br>
① 出勤場所（`employee.workLocation`）を表示するため、`'未設定'` をそのプロパティの値を表示するJSXの式に置き換えてください。<br>
② `className` に文字色のクラス（`employee.workLocationClass`）の値を、JSXの式を使って指定してください。
:::

::: {#ex02-22-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-22-check .paragraph}
ブラウザーで［2.2 プロフィール画面に社員情報を表示する］を選択してください。プロフィール画像と氏名「田中 太郎」、部署「開発部」が表示され、出勤場所「新宿オフィス」が青色の太字で表示されることを確認してください。また、ソースコードで画像の `alt` に社員の氏名を指定していることを確認してください。
:::

![社員情報画面の修正前と修正後](assets/ex02-22-comparison.png){#ex02-22-comparison}

::::

:::: {#page-5 .source-page}

::: {#ex02-23-title .heading}
[演習 2.3. 出勤場所に応じてプロフィールを切り替える]{.s001}
:::

::: {#ex02-23-task .paragraph}
社員情報画面に、田中 太郎さんのプロフィール画像と出勤場所を表示します。［オフィス］と［リモートワーク］をクリックすると、出勤場所・画像・文字色がまとめて切り替わるようにしてください。ボタンと関数の対応は用意されています。
:::

::: {#ex02-23-target .exercise-target}
**修正対象ファイル**

`ex2-question/src/components/Q2_3.tsx`
:::

::: {#ex02-23-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト2.3節（78〜85ページ）

`ch02-basic/src/components/Sample2_3.tsx`

`ch02-basic/src/components/Sample2_2.tsx`

商品の数量をstateで保持し、更新用の関数で値を変更する方法を確認してください。2.2節（67〜74ページ）の画像・文字色の属性設定も参考にしてください。
:::

::: {#ex02-23-steps-title .heading level="minor"}
作業手順
:::

::: {#ex02-23-step-a .paragraph keep-lines="true"}
**a. Hookの読み込み（Q2_3.tsx 3行目付近）**<br>
画面の状態を管理するため、`'react'` から `useState` を名前付きインポートしてください。
:::

::: {#ex02-23-step-b .paragraph keep-lines="true"}
**b. 出勤場所・写真・文字色のstateの定義（Q2_3.tsx 8行目付近）**<br>
次の3つのstateを定義してください。
:::

::: {#ex02-23-data-b .table column-widths="24 21 30 25"}
| state名 | 意味 | 更新用関数名 | 初期値 |
| --- | --- | --- | --- |
| `workLocation` | 出勤場所 | `setWorkLocation` | `'未設定'` |
| `photoUrl` | プロフィール画像のパス | `setPhotoUrl` | `'/images/photo1.png'` |
| `workLocationClass` | 出勤場所の文字色・太さを指定するクラス | `setWorkLocationClass` | `''` |
:::

::: {#ex02-23-step-c .paragraph keep-lines="true"}
**c. オフィス勤務への切り替え（Q2_3.tsx 14行目付近）**<br>
オフィス勤務の表示に切り替える関数（`changeOfficeWork`）の中で、各stateの更新用関数を使い、出勤場所（`workLocation`）を `'新宿オフィス'`、画像のパス（`photoUrl`）を `'/images/photo2.png'`、文字色のクラス（`workLocationClass`）を `'text-primary fw-bold'` に更新してください。
:::

::: {#ex02-23-step-d .paragraph keep-lines="true"}
**d. リモートワークへの切り替え（Q2_3.tsx 23行目付近）**<br>
リモートワークの表示に切り替える関数（`changeRemoteWork`）の中で、各stateの更新用関数を使い、出勤場所（`workLocation`）を `'在宅勤務'`、画像のパス（`photoUrl`）を `'/images/photo3.png'`、文字色のクラス（`workLocationClass`）を `'text-danger fw-bold'` に更新してください。
:::

::: {#ex02-23-step-e .paragraph keep-lines="true"}
**e. プロフィール画像の表示（Q2_3.tsx 34行目付近）**<br>
`<img>` の `src` に画像のパス（`photoUrl`）の値をJSXの式で指定し、`alt` に固定の文字列 `'田中 太郎'` を指定してください。
:::

::: {#ex02-23-step-f .paragraph keep-lines="true"}
**f. 出勤場所の表示と文字色の設定（Q2_3.tsx 41行目付近）**<br>
出勤場所を表示する `<p>` 要素に、次の2つの処理を記述してください。<br>
① 仮の文字列 `'未設定'` を、出勤場所（`workLocation`）の値を表示するJSXの式に置き換えてください。<br>
② `className` に文字色のクラス（`workLocationClass`）の値をJSXの式で指定してください。
:::

::: {#ex02-23-step-g .paragraph keep-lines="true"}
**g. ［オフィス］ボタンの確認（Q2_3.tsx 50行目付近）**<br>
［オフィス］の `onClick` に `changeOfficeWork` が指定されていることを確認してください。
:::

::: {#ex02-23-step-h .paragraph keep-lines="true"}
**h. ［リモートワーク］ボタンの確認（Q2_3.tsx 58行目付近）**<br>
［リモートワーク］の `onClick` に `changeRemoteWork` が指定されていることを確認してください。<br>
イベントの詳しい指定方法は2.4節で学習するため、この箇所は修正不要です。
:::

::: {#ex02-23-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-23-check .paragraph}
ブラウザーで［2.3 出勤場所に応じてプロフィールを切り替える］を選択してください。最初に出勤場所が「未設定」であり、初期画像が表示されることを確認します。［オフィス］、［リモートワーク］、再度［オフィス］の順にクリックし、写真・出勤場所・文字色が同時に切り替わることを確認してください。
:::

![同じ［オフィス］操作を行ったときの修正前後](assets/ex02-23-comparison.png){#ex02-23-comparison}

![初期表示と勤務先を切り替えた直後の社員情報画面](assets/ex02-23-states.png){#ex02-23-states}

::::

:::: {#page-6 .source-page}

::: {#ex02-24-title .heading}
[演習 2.4. 社員の選択ボタンで社員情報を表示する]{.s001}
:::

::: {#ex02-24-task .paragraph}
社員一覧の［選択］ボタンをクリックすると、選択した社員の氏名と部署が画面上部に表示されるようにします。社員ごとに別の関数を作るのではなく、1つの共通関数に異なる値を渡してください。［選択を解除］で初期表示に戻るようにします。
:::

::: {#ex02-24-target .exercise-target}
**修正対象ファイル**

`ex2-question/src/components/Q2_4.tsx`
:::

::: {#ex02-24-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト2.4節（91〜99ページ）

`ch02-basic/src/components/Sample2_4.tsx`

引数を持つ関数をクリック時に呼び出す方法と、引数を持たない関数をイベントハンドラーとして指定する方法を確認してください。stateの定義・更新は2.3節も参考にしてください。
:::

::: {#ex02-24-steps-title .heading level="minor"}
作業手順
:::

::: {#ex02-24-step-a .paragraph keep-lines="true"}
**a. Hookの読み込み（Q2_4.tsx 3行目付近）**<br>
画面の状態を管理するため、`'react'` から `useState` を名前付きインポートしてください。
:::

::: {#ex02-24-step-b .paragraph keep-lines="true"}
**b. 選択中の社員情報の定義（Q2_4.tsx 8行目付近）**<br>
次の2つのstateを定義してください。
:::

::: {#ex02-24-data-b .table column-widths="24 24 32 20"}
| state名 | 意味 | 更新用関数名 | 初期値 |
| --- | --- | --- | --- |
| `selectedName` | 選択中の氏名 | `setSelectedName` | `'未選択'` |
| `selectedDepartment` | 選択中の部署 | `setSelectedDepartment` | `'未設定'` |
:::

::: {#ex02-24-step-c .paragraph keep-lines="true"}
**c. 選択用の関数の作成（Q2_4.tsx 13行目付近）**<br>
選択した社員の氏名と部署をstateに反映する関数（`selectEmployee`）を作成してください。氏名（`name`）と部署（`department`）を、この順に文字列型の引数として受け取ってください。氏名（`name`）で選択中の氏名（`selectedName`）を、部署（`department`）で選択中の部署（`selectedDepartment`）を更新してください。
:::

::: {#ex02-24-step-d .paragraph keep-lines="true"}
**d. 選択解除用の関数の作成（Q2_4.tsx 20行目付近）**<br>
社員の選択を解除する関数（`clearSelection`）を引数なしで作成してください。選択中の氏名（`selectedName`）を `'未選択'`、選択中の部署（`selectedDepartment`）を `'未設定'` に戻してください。
:::

::: {#ex02-24-step-e .paragraph keep-lines="true"}
**e. 選択中の社員情報の表示（Q2_4.tsx 28行目付近）**<br>
選択中の社員名の仮の文字列 `'未選択'` を、選択中の氏名（`selectedName`）の値を表示するJSXの式に置き換えてください。部署欄の仮の文字列 `'未設定'` も、選択中の部署（`selectedDepartment`）の値を表示するJSXの式に置き換えてください。
:::

::: {#ex02-24-step-f .paragraph keep-lines="true"}
**f. 各社員の選択ボタンの設定（Q2_4.tsx 46行目付近）**<br>
各行の［選択］ボタンの `onClick` に、クリック時に `selectEmployee` を実行するアロー関数を指定してください。引数は氏名（`name`）、部署（`department`）の順に、次の値を渡してください。<br><br>
● 田中 太郎の行: `'田中 太郎', '開発部'`<br>
● 鈴木 花子の行: `'鈴木 花子', '総務部'`
:::

::: {#ex02-24-step-g .paragraph keep-lines="true"}
**g. 選択解除ボタンの設定（Q2_4.tsx 80行目付近）**<br>
［選択を解除］をクリックすると `clearSelection` が実行されるよう、`onClick` に関数を指定してください。
:::

::: {#ex02-24-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-24-check .paragraph}
ブラウザーで［2.4 社員の選択ボタンで社員情報を表示する］を選択してください。田中 太郎の［選択］、鈴木 花子の［選択］、［選択を解除］の順にクリックし、氏名と部署が対応する組み合わせに切り替わることを確認してください。
:::

![田中 太郎の［選択］を押したときの修正前後](assets/ex02-24-comparison.png){#ex02-24-comparison}

![2名を選択してから解除するまでの画面](assets/ex02-24-states.png){#ex02-24-states}

::::

:::: {#page-7 .source-page}

::: {#ex02-25-title .heading}
[演習 2.5. 在席状況に応じて表示と操作を切り替える]{.s001}
:::

::: {#ex02-25-task .paragraph}
社員の在席状況を管理する画面を作成します。在席中と離席中で表示や操作できるボタンを切り替えます。離席した回数も記録し、離席中だけ緊急連絡の案内を表示してください。
:::

::: {#ex02-25-target .exercise-target}
**修正対象ファイル**

`ex2-question/src/components/Q2_5.tsx`
:::

::: {#ex02-25-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト2.5節（103〜111ページ）

`ch02-basic/src/components/Sample2_5.tsx`

［1個購入］ボタンから呼び出す関数（`purchaseOne`）で、if文を使って在庫があるときだけ在庫数を1減らす処理を確認してください。この関数をボタンの `onClick` に指定する方法、三項演算子による文字列・CSSクラスの切り替え、論理AND演算子による表示、`disabled` 属性も確認してください。
:::

::: {#ex02-25-steps-title .heading level="minor"}
作業手順
:::

::: {#ex02-25-step-a .paragraph keep-lines="true"}
**a. Hookの読み込み（Q2_5.tsx 3行目付近）**<br>
画面の状態を管理するため、`'react'` から `useState` を名前付きインポートしてください。
:::

::: {#ex02-25-step-b .paragraph keep-lines="true"}
**b. 在席状況と離席回数の定義（Q2_5.tsx 8行目付近）**<br>
次の2つのstateを定義してください。
:::

::: {#ex02-25-data-b .table}
| state名 | 意味 | 更新用関数名 | 初期値 |
| --- | --- | --- | --- |
| `isAtDesk` | 在席状況（true: 在席中、false: 離席中） | `setIsAtDesk` | `true` |
| `awayCount` | 本日の離席回数 | `setAwayCount` | `0` |
:::

::: {#ex02-25-step-c .paragraph keep-lines="true"}
**c. 離席中に切り替えて離席回数を増やす関数（`markAway`）の作成<br>（Q2_5.tsx 13行目付近）**<br>
引数なしの関数を作成してください。if文で在席状況（`isAtDesk`）を判定し、`true`（在席中）の場合だけ、同じif文の中で次の2つを行ってください。<br>
① 在席状況の更新用関数（`setIsAtDesk`）に `false` を渡してください。<br>
② 離席回数の更新用関数（`setAwayCount`）に、本日の離席回数（`awayCount`）に1を足した値を渡してください。
:::

::: {#ex02-25-step-d .paragraph keep-lines="true"}
**d. 在席中に戻す関数（`returnToDesk`）の作成（Q2_5.tsx 20行目付近）**<br>
引数なしの関数を作成し、在席状況の更新用関数（`setIsAtDesk`）に `true` を渡してください。本日の離席回数（`awayCount`）はそれまでの回数を保持してください。
:::

::: {#ex02-25-step-e .paragraph keep-lines="true"}
**e. 在席状況の表示と文字色の設定（Q2_5.tsx 28行目付近）**<br>
在席状況を表示する `<p>` 要素で、在席状況（`isAtDesk`）を条件にした三項演算子を使用し、次の2つを切り替えてください。<br>
① 仮の文字列 `'未設定'` を、`true` の場合は `'在席中'`、`false` の場合は `'離席中'` と表示するJSXの式に置き換えてください。<br>
② `className` の値を、`true` の場合は `'text-success fw-bold'`、`false` の場合は `'text-danger fw-bold'` にしてください。
:::

::: {#ex02-25-step-f .paragraph keep-lines="true"}
**f. 離席回数の表示（Q2_5.tsx 37行目付近）**<br>
本日の離席回数の仮の文字列 `'未設定'` を、離席回数（`awayCount`）の値を表示するJSXの式に置き換え、その後ろに単位 `'回'` を表示してください。
:::

::: {#ex02-25-step-g .paragraph keep-lines="true"}
**g. 離席中の案内の表示（Q2_5.tsx 43行目付近）**<br>
離席回数欄の `<p>` 要素の直後、操作ボタンの前に、論理AND演算子（`&&`）を使用して、在席状況（`isAtDesk`）が `false` の場合だけ表示する `<p>` 要素を追加してください。表示する文字列は `'緊急の連絡は電話でお願いします。'`、`className` は `'text-danger'` とします。
:::

::: {#ex02-25-step-h .paragraph keep-lines="true"}
**h. ボタンから呼び出す関数の設定（Q2_5.tsx 49行目付近）**<br>
各ボタンの `onClick` に、クリック時に実行する関数を指定してください。<br>
① ［離席する］には、離席中に切り替えて離席回数を増やす関数（`markAway`）を指定してください。<br>
② ［在席に戻る］には、在席中に戻す関数（`returnToDesk`）を指定してください。
:::

::: {#ex02-25-step-i .paragraph keep-lines="true"}
**i. ボタンの有効・無効の切り替え（Q2_5.tsx 54行目付近）**<br>
各ボタンの `disabled` 属性に、無効にする条件を指定してください。在席状況（`isAtDesk`）が `false` のときは［離席する］を、`true` のときは［在席に戻る］を無効にしてください。
:::

::: {#ex02-25-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-25-check .paragraph}
ブラウザーで［2.5 在席状況に応じて表示と操作を切り替える］を選択してください。初期表示で在席中（緑色の太字）、離席回数0回を確認します。［離席する］、［在席に戻る］、［離席する］の順にクリックしてください。離席回数が1回、1回、2回となり、在席状況・案内文・ボタンの有効／無効が正しく変化することを確認してください。無効なボタンは操作できないことも確認してください。
:::

![［離席する］を押したときの修正前後](assets/ex02-25-comparison.png){#ex02-25-comparison}

![離席・復席を繰り返したときの画面と離席回数](assets/ex02-25-states.png){#ex02-25-states}

::::

:::: {#page-8 .source-page}

::: {#ex02-26-title .heading}
[演習 2.6. 社員一覧を表で表示し、社員を選択する]{.s001}
:::

::: {#ex02-26-task .paragraph}
用意された配列から社員1名につき表の1行を生成し、社員番号・氏名・部署・在席状況を表示します。在席状況を文字色で区別し、各行の［選択］を押すと選択した社員名が表の上に表示されるようにしてください。
:::

::: {#ex02-26-target .exercise-target}
**修正対象ファイル**

`ex2-question/src/components/Q2_6.tsx`
:::

::: {#ex02-26-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト2.6節（117〜125ページ）

`ch02-basic/src/components/Sample2_6.tsx`

配列からmap()で1件につき1行のJSXを生成し、keyで各行を識別する方法を確認してください。2.4節のイベント処理、2.5節の条件に応じた表示も参考にしてください。
:::

::: {#ex02-26-steps-title .heading level="minor"}
作業手順
:::

::: {#ex02-26-step-a .paragraph keep-lines="true"}
**a. Hookの読み込みの確認（Q2_6.tsx 3行目付近）**<br>
選択中の氏名をstateで管理するため、Reactから `useState` を読み込んでいます。ファイルの先頭にあるインポートを確認してください。
:::

::: {#ex02-26-step-b .paragraph keep-lines="true"}
**b. 社員データの確認（Q2_6.tsx 10行目付近）**<br>
表の各行の元になる社員データ（`employees`）には、4名分のオブジェクトを用意してあります。各要素にどのプロパティと値が含まれるかを確認してください。
:::

::: {#ex02-26-schema-b .table}
| プロパティ名 | 意味 | 型 |
| --- | --- | --- |
| `id` | 社員番号 | `number` |
| `name` | 氏名 | `string` |
| `department` | 部署 | `string` |
| `isAtDesk` | 在席中かどうか（true: 在席中、false: 離席中） | `boolean` |
:::

::: {#ex02-26-data-b .table}
| 社員番号（`id`） | 氏名（`name`） | 部署（`department`） | 在席状況（`isAtDesk`） |
| --- | --- | --- | --- |
| `101` | `'田中 太郎'` | `'開発部'` | `true` |
| `102` | `'鈴木 花子'` | `'総務部'` | `false` |
| `103` | `'佐藤 健一'` | `'営業部'` | `true` |
| `104` | `'伊藤 美咲'` | `'開発部'` | `false` |
:::

::: {#ex02-26-step-c .paragraph keep-lines="true"}
**c. 選択中の氏名の初期値の確認（Q2_6.tsx 22行目付近）**<br>
選択中の氏名（`selectedName`）の初期値が `'未選択'` であることを確認してください。
:::

::: {#ex02-26-step-d .paragraph keep-lines="true"}
**d. 社員を選択する関数の引数の確認（Q2_6.tsx 26行目付近）**<br>
社員を選択する関数（`selectEmployee`）が、文字列型の引数（`name`）で氏名を受け取ることを確認してください。
:::

::: {#ex02-26-step-e .paragraph keep-lines="true"}
**e. 選択中の氏名の更新処理の確認（Q2_6.tsx 30行目付近）**<br>
受け取った氏名（`name`）を更新用関数（`setSelectedName`）に渡していることを確認してください。
:::

::: {#ex02-26-step-f .paragraph keep-lines="true"}
**f. 選択中の社員名の表示の確認（Q2_6.tsx 39行目付近）**<br>
［選択］の結果を表の上に反映するため、選択中の氏名（`selectedName`）を表示欄のJSXの式で参照していることを確認してください。
:::

::: {#ex02-26-step-g .paragraph keep-lines="true"}
**g. 社員ごとの行の生成（Q2_6.tsx 54行目付近）**<br>
`<tbody>` の直後、仮の `<tr>` の直前に、社員データ（`employees`）を `map()` で処理するJSXの式を書き始め、仮の行の `</tr>` の直後で式を閉じてください。仮の行をひな形に、社員1件につき1行を返してください。1件分の変数名は `employee` とし、各 `<tr>` の `key` に社員番号（`employee.id`）を指定してください。
:::

::: {#ex02-26-step-h .paragraph keep-lines="true"}
**h. 社員情報と在席状況の表示（Q2_6.tsx 62行目付近）**<br>
1〜4列目では、`<td>` の開始タグを閉じる `>` と `</td>` の間の `'未設定'` を置き換えてください。<br>
① 1〜3列目には、社員番号（`employee.id`）、氏名（`employee.name`）、部署（`employee.department`）をJSXの式で表示してください。<br>
② 4列目には、在席状況（`employee.isAtDesk`）が `true` なら `'在席中'`、`false` なら `'離席中'` と表示する三項演算子を記述してください。<br>
③ 4列目の開始タグを閉じる `>` より前に `className` を追加してください。同じ条件の三項演算子で `true` なら `'text-success fw-bold'`、`false` なら `'text-danger fw-bold'` を指定してください。
:::

::: {#ex02-26-step-i .paragraph keep-lines="true"}
**i. 社員ごとの選択ボタンの設定（Q2_6.tsx 77行目付近）**<br>
5列目の［選択］ボタンの開始タグを閉じる `>` より前に `onClick` を追加してください。クリック時に、選択した社員の氏名を記録する関数（`selectEmployee`）に、その行の氏名（`employee.name`）を渡すアロー関数を指定してください。
:::

::: {#ex02-26-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-26-check .paragraph}
ブラウザーで［2.6 社員一覧を表で表示し、社員を選択する］を選択してください。社員情報4件が表示されることと、在席中が緑色の太字、離席中が赤色の太字になることを確認してください。佐藤 健一の［選択］、続いて伊藤 美咲の［選択］をクリックし、選択中の社員名が切り替わることを確認してください。ブラウザーの開発者ツールのコンソールでkeyに関する警告がないことも確認してください。
:::

![社員一覧の実装前後](assets/ex02-26-comparison.png){#ex02-26-comparison}

![社員一覧の各行の選択ボタンによる表示の変化](assets/ex02-26-states.png){#ex02-26-states}

::::

:::: {#page-9 .source-page}

::: {#ex02-27-title .heading}
[演習 2.7. 社員登録フォームと入力内容の確認欄を作る]{.s001}
:::

::: {#ex02-27-task .paragraph}
社員登録画面のフォームをstateと連動させます。氏名・部署・勤務先・Reactの経験を入力または選択するたび、画面下部の確認欄に内容が反映されるようにしてください。［入力をクリア］でフォームと確認欄が初期状態に戻ることも確認します。実際の社員登録処理は行いません。
:::

::: {#ex02-27-target .exercise-target}
**修正対象ファイル**

`ex2-question/src/components/Q2_7.tsx`
:::

::: {#ex02-27-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト2.7節（130〜144ページ）

`ch02-basic/src/components/Sample2_7.tsx`

テキスト入力欄・セレクトボックス・チェックボックスのstateとの連動、クリア処理を確認してください。勤務先の選択では2.7節の補足「ラジオボタンの場合」（143〜144ページ）も参考にしてください。
:::

::: {#ex02-27-steps-title .heading level="minor"}
作業手順
:::

::: {#ex02-27-step-a .paragraph keep-lines="true"}
**a. Hookの読み込みの確認（Q2_7.tsx 3行目付近）**<br>
フォームの各入力値をstateで管理するため、Reactから `useState` を読み込んでいます。ファイルの先頭にあるインポートを確認してください。
:::

::: {#ex02-27-step-b .paragraph keep-lines="true"}
**b. 氏名のstateの確認（Q2_7.tsx 10行目付近）**<br>
氏名（`name`）の初期値と更新用関数を確認してください。
:::

::: {#ex02-27-step-c .paragraph keep-lines="true"}
**c. 部署のstateの確認（Q2_7.tsx 15行目付近）**<br>
部署（`department`）の初期値と更新用関数を確認してください。
:::

::: {#ex02-27-step-d .paragraph keep-lines="true"}
**d. 勤務先のstateの確認（Q2_7.tsx 19行目付近）**<br>
勤務先（`workLocation`）の初期値と更新用関数を確認してください。
:::

::: {#ex02-27-step-e .paragraph keep-lines="true" keep-next="1"}
**e. Reactの経験の有無を管理するstateの確認（Q2_7.tsx 23行目付近）**<br>
Reactの経験の有無（`hasReactExperience`）の初期値と更新用関数を確認してください。
:::

::: {#ex02-27-data-b-e .table column-widths="25 24 31 20"}
| state名 | 意味 | 更新用関数名 | 初期値 |
| --- | --- | --- | --- |
| `name` | 氏名 | `setName` | `''` |
| `department` | 部署 | `setDepartment` | `'未設定'` |
| `workLocation` | 勤務先 | `setWorkLocation` | `'新宿オフィス'` |
| `hasReactExperience` | Reactの経験の有無 | `setHasReactExperience` | `false` |
:::

::: {#ex02-27-step-f .paragraph keep-lines="true"}
**f. 氏名のクリア処理の確認（Q2_7.tsx 29行目付近）**<br>
`setName` で氏名（`name`）を `''` に戻すことを確認してください。
:::

::: {#ex02-27-step-g .paragraph keep-lines="true"}
**g. 部署の初期化処理の確認（Q2_7.tsx 33行目付近）**<br>
`setDepartment` で部署（`department`）を `'未設定'` に戻すことを確認してください。
:::

::: {#ex02-27-step-h .paragraph keep-lines="true"}
**h. 勤務先の初期化処理の確認（Q2_7.tsx 37行目付近）**<br>
`setWorkLocation` で勤務先（`workLocation`）を `'新宿オフィス'` に戻すことを確認してください。
:::

::: {#ex02-27-step-i .paragraph keep-lines="true"}
**i. Reactの経験の有無の初期化処理の確認（Q2_7.tsx 41行目付近）**<br>
`setHasReactExperience` でReactの経験の有無（`hasReactExperience`）を `false` に戻すことを確認してください。
:::

::: {#ex02-27-step-j .paragraph keep-lines="true"}
**j. 氏名入力欄との連動（Q2_7.tsx 52行目付近）**<br>
氏名入力欄の `<input>` に `value` と `onChange` を指定してください。`value` に氏名（`name`）の値を設定し、入力時にはイベントオブジェクトの `target.value` から取得した値で氏名（`name`）を更新してください。
:::

::: {#ex02-27-step-k .paragraph keep-lines="true"}
**k. 部署選択欄との連動（Q2_7.tsx 65行目付近）**<br>
部署の `<select>` に `value` と `onChange` を指定してください。`value` に部署（`department`）の値を設定し、選択時にはイベントオブジェクトの `target.value` から取得した値で部署（`department`）を更新してください。
:::

::: {#ex02-27-step-l .paragraph keep-lines="true"}
**l. 勤務先のラジオボタンとの連動（Q2_7.tsx 82行目付近）**<br>
2つのラジオボタンの `checked` と `onChange` を指定してください。勤務先（`workLocation`）が、各ラジオボタンの `value`（`'新宿オフィス'` または `'在宅勤務'`）と一致するときだけチェックされるようにしてください。選択時にはイベントオブジェクトの `target.value` から取得した値で勤務先（`workLocation`）を更新してください。
:::

::: {#ex02-27-step-m .paragraph keep-lines="true"}
**m. チェックボックスとの連動（Q2_7.tsx 111行目付近）**<br>
［Reactの経験あり］の `<input>` の `checked` にReactの経験の有無（`hasReactExperience`）の値を指定してください。`onChange` で、イベントオブジェクトの `target.checked` から取得した真偽値を使ってReactの経験の有無（`hasReactExperience`）を更新してください。
:::

::: {#ex02-27-step-n .paragraph keep-lines="true"}
**n. ［入力をクリア］ボタンの確認（Q2_7.tsx 124行目付近）**<br>
［入力をクリア］の `onClick` に、入力内容を初期値に戻す関数（`clearForm`）が指定されていることを確認してください。
:::

::: {#ex02-27-step-o .paragraph keep-lines="true"}
**o. 確認欄の表示（Q2_7.tsx 134行目付近）**<br>
「入力内容の確認」の下にある4つの `<p>` 要素に、以下の内容を表示してください。<br>
① 氏名（`name`）をJSXの式で表示してください。空文字列 `''` の場合は、論理OR演算子（`||`）を使って `'未入力'` と表示してください。<br>
② 部署（`department`）の値をJSXの式で表示してください。<br>
③ 勤務先（`workLocation`）の値をJSXの式で表示してください。さらに、その `<p>` の `className` に三項演算子を使い、勤務先（`workLocation`）が `'新宿オフィス'` の場合は `'text-primary fw-bold'`、`'在宅勤務'` の場合は `'text-danger fw-bold'` を指定してください。<br>
④ Reactの経験の有無（`hasReactExperience`）を条件にした三項演算子で、`true` の場合は `'あり'`、`false` の場合は `'なし'` を表示してください。
:::

::: {#ex02-27-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-27-check .paragraph}
ブラウザーで［2.7 社員登録フォームと入力内容の確認欄を作る］を選択してください。氏名に「高橋 直人」、部署に「営業部」、勤務先に「在宅勤務」を指定し、［Reactの経験あり］にチェックを付けます。確認欄に入力内容が表示され、勤務先が赤色の太字になることを確認してください。
:::

![同じ入力を行ったときの修正前後](assets/ex02-27-comparison.png){#ex02-27-comparison}

::: {#ex02-27-switch .paragraph}
勤務先を「新宿オフィス」に変更し、チェックを外します。確認欄の勤務先が青色の太字になり、「Reactの経験：なし」と表示されることを確認してください。［入力をクリア］を押し、フォームと確認欄が初期状態に戻ることを確認してください。
:::

::: {#ex02-27-reset .paragraph}
もう一度「在宅勤務」を選び、［Reactの経験あり］にチェックを付けたまま［入力をクリア］を押してください。勤務先が「新宿オフィス」に戻り、チェックが外れ、確認欄にも「新宿オフィス」「Reactの経験：なし」と表示されることを確認してください。
:::

![フォームの入力・勤務先の切り替え・クリアによる表示の変化](assets/ex02-27-states.png){#ex02-27-states}

::::
