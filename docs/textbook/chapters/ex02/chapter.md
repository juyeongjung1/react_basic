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
● トップ画面と社員情報画面でデータを表示し、画像や文字色などの属性を設定する。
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
● 演習2.6　20分
:::

::: {#ex02-time-27 .paragraph}
● 演習2.7　25分
:::

::: {#ex02-time-total .paragraph}
合計：約110分
:::

::: {#ex02-setup-title .heading}
[使用するプロジェクトと準備]{.s001}
:::

::: {#ex02-setup-projects .paragraph}
この章では、問題用プロジェクト `ex2-question` を使用します。研修開始時に登録したワークスペースに、`ex2-question` が表示されていることを確認してください。前の章の開発サーバーが起動中の場合は停止してください。
:::

::: {#ex02-setup-tree .code code-label="演習用プロジェクトの構成" example="true"}
```text
ex2-question/
├─ package.json        ← このフォルダーで npm install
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
ブラウザーの演習選択メニューから対象の演習を選択し、`ex2-question` の修正対象ファイルを開いてください。問題文と同じ記号（a.、b.、c. …）のコメントに沿って作業し、保存してください。演習の動作確認には `ex2-question` の開発サーバーのURLを使用します。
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

テキスト2.1節（66〜69ページ）

`ch01-setup/src/App.tsx`

関数コンポーネント内で定数を定義し、その値をJSXで表示する方法を確認してください。
:::

::: {#ex02-21-steps-title .heading level="minor"}
作業手順
:::

::: {#ex02-21-step-a .paragraph keep-lines="true"}
**a. 表示する値の定義**<br>
定数 `systemName` と `guideMessage` を宣言し、それぞれ「社員管理システム」、「社員情報と勤怠状況を確認できます。」で初期化してください。
:::

::: {#ex02-21-step-b .paragraph keep-lines="true"}
**b. システム名の表示**<br>
`<main>` の中に `<h1>` 要素を作成し、`systemName` の値を表示してください。
:::

::: {#ex02-21-step-c .paragraph keep-lines="true"}
**c. 案内文の表示**<br>
`<h1>` 要素の下に `<p>` 要素を作成し、`guideMessage` の値を表示してください。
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

テキスト2.2節（76〜83ページ）

`ch02-basic/src/components/Sample2_2.tsx`

オブジェクトの定義とプロパティの参照、画像の `src`・`alt`、`className` にJavaScriptの値を指定する方法を確認してください。
:::

::: {#ex02-22-steps-title .heading level="minor"}
作業手順
:::

::: {#ex02-22-step-a .paragraph keep-lines="true"}
**a. 社員情報の定義**<br>
定数 `employee` を宣言し、次のプロパティを持つオブジェクトで初期化してください。
:::

::: {#ex02-22-employee-data .table}
| プロパティ名 | 値 |
|---|---|
| `name` | 田中 太郎 |
| `department` | 開発部 |
| `workLocation` | 新宿オフィス |
| `photoUrl` | `/images/photo2.png` |
| `workLocationClass` | `text-primary fw-bold` |
:::

::: {#ex02-22-step-b .paragraph keep-lines="true"}
**b. プロフィール画像の設定**<br>
`<img>` の `src` に `employee` の画像のパス、`alt` に氏名を指定してください。
:::

::: {#ex02-22-step-c .paragraph keep-lines="true"}
**c. 社員情報の表示**<br>
氏名・部署・出勤場所の「未設定」を、それぞれ `employee` の対応するプロパティの値に置き換えてください。
:::

::: {#ex02-22-step-d .paragraph keep-lines="true"}
**d. 出勤場所の文字色の設定**<br>
出勤場所を表示する `<p>` の `className` に、`employee` の文字色のクラスを指定してください。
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

テキスト2.3節（87〜95ページ）

`ch02-basic/src/components/Sample2_3.tsx`

`ch02-basic/src/components/Sample2_2.tsx`

商品の数量をstateで保持し、更新用の関数で値を変更する方法を確認してください。2.2節（76〜83ページ）の画像・文字色の属性設定も参考にしてください。
:::

::: {#ex02-23-steps-title .heading level="minor"}
作業手順
:::

::: {#ex02-23-step-a .paragraph keep-lines="true"}
**a. Hookの読み込み**<br>
Reactから `useState` をインポートしてください。
:::

::: {#ex02-23-step-b .paragraph keep-lines="true"}
**b. 出勤場所・写真・文字色のstateの定義**<br>
次の3つのstateを定義してください。
:::

::: {#ex02-23-data-b .table}
| state名 | 更新用関数名 | 初期値 |
| --- | --- | --- |
| workLocation | setWorkLocation | 未設定 |
| photoUrl | setPhotoUrl | /images/photo1.png |
| workLocationClass | setWorkLocationClass | 空文字列 |
:::

::: {#ex02-23-step-c .paragraph keep-lines="true"}
**c. オフィス勤務への切り替え**<br>
`changeOfficeWork` 関数内で、出勤場所を「新宿オフィス」、画像のパスを `/images/photo2.png`、文字色のクラスを `text-primary fw-bold` に更新してください。
:::

::: {#ex02-23-step-d .paragraph keep-lines="true"}
**d. リモートワークへの切り替え**<br>
`changeRemoteWork` 関数内で、出勤場所を「在宅勤務」、画像のパスを `/images/photo3.png`、文字色のクラスを `text-danger fw-bold` に更新してください。
:::

::: {#ex02-23-step-e .paragraph keep-lines="true"}
**e. プロフィール画像の表示**<br>
`<img>` の `src` に `photoUrl` の値、`alt` に「田中 太郎」を指定してください。
:::

::: {#ex02-23-step-f .paragraph keep-lines="true"}
**f. 出勤場所と文字色の表示**<br>
出勤場所欄の「未設定」を `workLocation` の値に置き換え、`className` に `workLocationClass` の値を指定してください。
:::

::: {#ex02-23-step-g .paragraph keep-lines="true"}
**g. ボタンと関数の対応の確認**<br>
［オフィス］で `changeOfficeWork`、［リモートワーク］で `changeRemoteWork` が実行されるように設定されています。各ボタンと関数の対応を確認してください。イベントの詳しい指定方法は2.4節で学習するため、この箇所は修正不要です。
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

テキスト2.4節（100〜107ページ）

`ch02-basic/src/components/Sample2_4.tsx`

引数を持つ関数をクリック時に呼び出す方法と、引数を持たない関数をイベントハンドラーとして指定する方法を確認してください。stateの定義・更新は2.3節も参考にしてください。
:::

::: {#ex02-24-steps-title .heading level="minor"}
作業手順
:::

::: {#ex02-24-step-a .paragraph keep-lines="true"}
**a. Hookの読み込み**<br>
Reactから `useState` をインポートしてください。
:::

::: {#ex02-24-step-b .paragraph keep-lines="true"}
**b. 選択中の社員情報の定義**<br>
次の2つのstateを定義してください。
:::

::: {#ex02-24-data-b .table}
| state名 | 更新用関数名 | 初期値 |
| --- | --- | --- |
| selectedName | setSelectedName | 未選択 |
| selectedDepartment | setSelectedDepartment | 未設定 |
:::

::: {#ex02-24-step-c .paragraph keep-lines="true"}
**c. 選択用の関数の作成**<br>
文字列型の引数 `name` と `department` を受け取る `selectEmployee` 関数を作成し、受け取った氏名と部署でそれぞれのstateを更新してください。
:::

::: {#ex02-24-step-d .paragraph keep-lines="true"}
**d. 選択解除用の関数の作成**<br>
引数のない `clearSelection` 関数を作成し、氏名と部署のstateをbの初期値に戻してください。
:::

::: {#ex02-24-step-e .paragraph keep-lines="true"}
**e. 選択中の社員情報の表示**<br>
「選択中の社員：未選択」と「部署：未設定」の値を、それぞれ対応するstateの値に置き換えてください。
:::

::: {#ex02-24-step-f .paragraph keep-lines="true"}
**f. 各社員の選択ボタンの設定**<br>
田中 太郎（開発部）と鈴木 花子（総務部）の各行の［選択］をクリックすると、`selectEmployee` にその行の氏名と部署を渡して実行するように、`onClick` を設定してください。
:::

::: {#ex02-24-step-g .paragraph keep-lines="true"}
**g. 選択解除ボタンの設定**<br>
［選択を解除］をクリックすると `clearSelection` が実行されるように、`onClick` を設定してください。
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

テキスト2.5節（112〜124ページ）

`ch02-basic/src/components/Sample2_5.tsx`

在庫数に応じて処理するif文、三項演算子による文字列・CSSクラスの切り替え、論理AND演算子による表示、disabled属性を確認してください。
:::

::: {#ex02-25-steps-title .heading level="minor"}
作業手順
:::

::: {#ex02-25-step-a .paragraph keep-lines="true"}
**a. Hookの読み込み**<br>
Reactから `useState` をインポートしてください。
:::

::: {#ex02-25-step-b .paragraph keep-lines="true"}
**b. 在席状況と離席回数の定義**<br>
次の2つのstateを定義してください。
:::

::: {#ex02-25-data-b .table}
| state名 | 更新用関数名 | 初期値 |
| --- | --- | --- |
| isAtDesk | setIsAtDesk | true（在席中） |
| awayCount | setAwayCount | 0 |
:::

::: {#ex02-25-step-c .paragraph keep-lines="true"}
**c. 離席処理の作成**<br>
引数のない `markAway` 関数を作成してください。if文を使用して、在席中の場合に限り `isAtDesk` を `false` に更新し、`awayCount` を1増やしてください。
:::

::: {#ex02-25-step-d .paragraph keep-lines="true"}
**d. 復席処理の作成**<br>
引数のない `returnToDesk` 関数を作成し、`isAtDesk` を `true` に更新してください。離席回数は変更しません。
:::

::: {#ex02-25-step-e .paragraph keep-lines="true"}
**e. 在席状況の表示**<br>
三項演算子を使用し、在席中は「在席中」、離席中は「離席中」と表示してください。出力する `<p>` の `className` も三項演算子で `text-success fw-bold`（在席中）、`text-danger fw-bold`（離席中）に切り替えてください。
:::

::: {#ex02-25-step-f .paragraph keep-lines="true"}
**f. 離席回数の表示**<br>
「本日の離席回数：未設定」の「未設定」を、`awayCount` の値と単位「回」が表示されるように置き換えてください。
:::

::: {#ex02-25-step-g .paragraph keep-lines="true"}
**g. 離席中の案内の表示**<br>
離席回数欄と操作ボタンの間に、論理AND演算子（`&&`）を使用して離席中だけ「緊急の連絡は電話でお願いします。」を `<p>` 要素で表示してください。文字色には `text-danger` を指定してください。
:::

::: {#ex02-25-step-h .paragraph keep-lines="true"}
**h. ボタンのイベント設定**<br>
［離席する］の `onClick` に `markAway`、［在席に戻る］の `onClick` に `returnToDesk` を指定してください。
:::

::: {#ex02-25-step-i .paragraph keep-lines="true"}
**i. ボタンの有効・無効の切り替え**<br>
`disabled` 属性を使用し、離席中は［離席する］、在席中は［在席に戻る］を無効にしてください。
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
社員情報4件を1つの配列で管理し、社員番号・氏名・部署・在席状況を一覧に表示します。在席状況を文字色で区別し、各行の［選択］を押すと選択した社員名が表の上に表示されるようにしてください。
:::

::: {#ex02-26-target .exercise-target}
**修正対象ファイル**

`ex2-question/src/components/Q2_6.tsx`
:::

::: {#ex02-26-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト2.6節（126〜135ページ）

`ch02-basic/src/components/Sample2_6.tsx`

配列からmap()で1件につき1行のJSXを生成し、keyで各行を識別する方法を確認してください。2.4節のイベント処理、2.5節の条件に応じた表示も参考にしてください。
:::

::: {#ex02-26-steps-title .heading level="minor"}
作業手順
:::

::: {#ex02-26-step-a .paragraph keep-lines="true"}
**a. Hookの読み込み**<br>
Reactから `useState` をインポートしてください。
:::

::: {#ex02-26-step-b .paragraph keep-lines="true"}
**b. 社員データの定義**<br>
定数 `employees` を宣言し、次の4件の社員情報をオブジェクトの配列として定義してください。`id` は数値、`name` と `department` は文字列、`isAtDesk` は真偽値とします。
:::

::: {#ex02-26-data-b .table}
| id | name | department | isAtDesk |
| --- | --- | --- | --- |
| 101 | 田中 太郎 | 開発部 | true |
| 102 | 鈴木 花子 | 総務部 | false |
| 103 | 佐藤 健一 | 営業部 | true |
| 104 | 伊藤 美咲 | 開発部 | false |
:::

::: {#ex02-26-step-c .paragraph keep-lines="true"}
**c. 選択中の社員名と選択処理の定義**<br>
`selectedName` を初期値「未選択」、更新用関数名 `setSelectedName` のstateとして定義してください。文字列型の引数 `name` を受け取る `selectEmployee` 関数を作成し、その値で `selectedName` を更新してください。
:::

::: {#ex02-26-step-d .paragraph keep-lines="true"}
**d. 選択中の社員名の表示**<br>
「選択中の社員：未選択」の「未選択」を `selectedName` の値に置き換えてください。
:::

::: {#ex02-26-step-e .paragraph keep-lines="true"}
**e. 社員ごとの行の生成**<br>
`<tbody>` 内の仮の1行を、`employees` を `map()` で処理して社員1件につき1行の `<tr>` を生成する記述に置き換えてください。1件分の変数名を `employee` とし、各行の `key` には社員番号を指定してください。
:::

::: {#ex02-26-step-f .paragraph keep-lines="true"}
**f. 社員情報と在席状況の表示**<br>
各行に社員番号・氏名・部署・在席状況を表示してください。在席状況は三項演算子で「在席中」と「離席中」を切り替え、在席状況の `<td>` に `text-success fw-bold` または `text-danger fw-bold` を指定してください。
:::

::: {#ex02-26-step-g .paragraph keep-lines="true"}
**g. 社員ごとの選択ボタンの設定**<br>
各行の操作列に［選択］ボタンを配置し、クリック時に `selectEmployee` へその行の社員名を渡してください。ボタンには `btn btn-outline-primary btn-sm` を指定します。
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
社員登録画面に、氏名・部署・勤務先・Reactの経験を入力するフォームを作成します。入力や選択を行うたびに、画面下部の確認欄に内容が反映されるようにしてください。［入力をクリア］でフォームと確認欄を初期状態に戻します。実際の社員登録処理は行いません。
:::

::: {#ex02-27-target .exercise-target}
**修正対象ファイル**

`ex2-question/src/components/Q2_7.tsx`
:::

::: {#ex02-27-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト2.7節（139〜155ページ）

`ch02-basic/src/components/Sample2_7.tsx`

テキスト入力欄・セレクトボックス・チェックボックスのstateとの連動、クリア処理を確認してください。勤務先の選択では2.7節の補足「ラジオボタンの場合」（154〜155ページ）も参考にしてください。
:::

::: {#ex02-27-steps-title .heading level="minor"}
作業手順
:::

::: {#ex02-27-step-a .paragraph keep-lines="true"}
**a. Hookの読み込み**<br>
Reactから `useState` をインポートしてください。
:::

::: {#ex02-27-step-b .paragraph keep-lines="true"}
**b. フォームのstateの定義**<br>
次の4つのstateを定義してください。
:::

::: {#ex02-27-data-b .table}
| state名 | 更新用関数名 | 初期値 |
| --- | --- | --- |
| name | setName | 空文字列 |
| department | setDepartment | 未設定 |
| workLocation | setWorkLocation | 新宿オフィス |
| hasReactExperience | setHasReactExperience | false |
:::

::: {#ex02-27-step-c .paragraph keep-lines="true"}
**c. 氏名入力欄との連動**<br>
氏名の `input` に `value` と `onChange` を指定し、入力値と `name` を連動させてください。
:::

::: {#ex02-27-step-d .paragraph keep-lines="true"}
**d. 部署選択欄との連動**<br>
部署の `select` に `value` と `onChange` を指定し、選択値と `department` を連動させてください。
:::

::: {#ex02-27-step-e .paragraph keep-lines="true"}
**e. 勤務先のラジオボタンとの連動**<br>
2つのラジオボタンの `checked` と `onChange` を指定してください。`workLocation` がそれぞれの選択肢（新宿オフィス・在宅勤務）と一致するときだけチェックされるようにし、選択された値で `workLocation` を更新してください。
:::

::: {#ex02-27-step-f .paragraph keep-lines="true"}
**f. チェックボックスとの連動**<br>
［Reactの経験あり］の `input` に `checked` と `onChange` を指定し、チェックの有無と `hasReactExperience` を連動させてください。
:::

::: {#ex02-27-step-g .paragraph keep-lines="true"}
**g. 入力内容のクリア処理**<br>
引数のない `clearForm` 関数を作成し、4つのstateをbの初期値に戻してください。［入力をクリア］の `onClick` にこの関数を指定してください。
:::

::: {#ex02-27-step-h .paragraph keep-lines="true"}
**h. 確認欄の表示**<br>
氏名・部署・勤務先・Reactの経験を対応するstateから表示してください。氏名が空文字列の場合は「未入力」と表示し、Reactの経験は三項演算子で「あり」と「なし」を切り替えてください。勤務先の文字色には三項演算子を使用し、新宿オフィスは `text-primary fw-bold`、在宅勤務は `text-danger fw-bold` としてください。
:::

::: {#ex02-27-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-27-check .paragraph}
ブラウザーで［2.7 社員登録フォームと入力内容の確認欄を作る］を選択してください。氏名に「高橋 直人」、部署に「営業部」、勤務先に「在宅勤務」を指定し、［Reactの経験あり］にチェックを付けてください。確認欄に対応する内容が表示され、勤務先が赤色の太字になることを確認してください。勤務先を「新宿オフィス」に変更し、チェックを外して表示を確認します。最後に［入力をクリア］を押し、フォームと確認欄の両方が初期状態に戻ることを確認してください。
:::

![同じ入力を行ったときの修正前後](assets/ex02-27-comparison.png){#ex02-27-comparison}

![フォームの入力・勤務先の切り替え・クリアによる表示の変化](assets/ex02-27-states.png){#ex02-27-states}

::::
