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
● トップ画面のシステム名と案内文、社員情報画面の氏名・部署・出勤場所・プロフィール画像を表示する。
:::

::: {#ex02-overview-interactions .paragraph}
● 出勤・退勤や社員の選択を画面に反映する。在席状況に応じて案内文とボタンを切り替える。
:::

::: {#ex02-overview-list-form .paragraph}
● 社員一覧を表に表示し、社員登録フォームの入力内容を確認欄に反映する。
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
● 演習2.3　10分
:::

::: {#ex02-time-24 .paragraph}
● 演習2.4　15分
:::

::: {#ex02-time-25 .paragraph}
● 演習2.5　15分
:::

::: {#ex02-time-26 .paragraph}
● 演習2.6　15分
:::

::: {#ex02-time-27 .paragraph}
● 演習2.7　20分
:::

::: {#ex02-time-total .paragraph}
合計：約90分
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
社員情報画面に氏名・部署・出勤場所・プロフィール画像を表示します。社員情報をオブジェクトで管理し、その値をJSXの内容や属性に指定してください。［オフィス］と［リモートワーク］を押した際に、出勤場所・画像・文字色に使用する値を切り替える処理は用意されています。
:::

::: {#ex02-22-target .exercise-target}
**修正対象ファイル**

`ex2-question/src/components/Q2_2.tsx`
:::

::: {#ex02-22-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト2.2節（76〜83ページ）

`ch02-basic/src/components/Sample2_2.tsx`

オブジェクトの定義、プロパティの表示、画像の `src`・`alt`、`className` に変数の値を指定する方法を確認してください。
:::

::: {#ex02-22-steps-title .heading level="minor"}
作業手順
:::

::: {#ex02-22-step-a .paragraph keep-lines="true"}
**a. 出勤場所ごとのデータの確認**<br>
`workplaces` には、初期状態・オフィス勤務・在宅勤務で使用する出勤場所、画像のパス、文字色のクラスが定義されています。各ボタンで使用されるデータの内容を確認してください。出勤場所を切り替える処理は実装済みです。この処理は後の節で学習する内容を含むため、変更する必要はありません。
:::

::: {#ex02-22-step-b .paragraph keep-lines="true"}
**b. 社員情報の定義**<br>
オブジェクト `employee` に、`name`（氏名）と `department`（部署）のプロパティを追加し、それぞれ「田中 太郎」、「開発部」を設定してください。出勤場所・画像のパス・文字色の情報を取り込むために用意されている記述は、そのまま使用してください。
:::

::: {#ex02-22-step-c .paragraph keep-lines="true"}
**c. プロフィール画像の設定**<br>
`<img>` の `src` に `employee` の画像のパス、`alt` に氏名を指定してください。
:::

::: {#ex02-22-step-d .paragraph keep-lines="true"}
**d. 氏名と部署の表示**<br>
氏名と部署の「未設定」を、それぞれ `employee` の氏名と部署の値に置き換えてください。
:::

::: {#ex02-22-step-e .paragraph keep-lines="true"}
**e. 出勤場所の表示**<br>
出勤場所の「未設定」を、`employee` の出勤場所の値に置き換えてください。
:::

::: {#ex02-22-step-f .paragraph keep-lines="true"}
**f. 出勤場所の文字色**<br>
出勤場所を表示する `<p>` の `className` に、`employee` の文字色のクラスを指定してください。
:::

::: {#ex02-22-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-22-check .paragraph}
ブラウザーで［2.2 プロフィール画面に社員情報を表示する］を選択してください。初期表示で氏名・部署と初期状態のプロフィール画像が表示され、出勤場所が「未設定」であることを確認してください。［オフィス］を押すと出勤場所が青色の太字で「新宿オフィス」に、続けて［リモートワーク］を押すと赤色の太字で「在宅勤務」に変わります。それぞれの操作に応じてプロフィール画像も切り替わることを確認してください。画像の `alt` に「田中 太郎」が設定されていることも確認してください。
:::

![［オフィス］を押したときの社員情報画面の修正前と修正後](assets/ex02-22-comparison.png){#ex02-22-comparison}

![初期表示から［オフィス］、［リモートワーク］を押した直後の画面](assets/ex02-22-states.png){#ex02-22-states}

::::

:::: {#page-5 .source-page}

::: {#ex02-23-title .heading}
[演習 2.3. 出勤・退勤に応じて勤怠状況を更新する]{.s001}
:::

::: {#ex02-23-task .paragraph}
勤怠状況をstateで管理します。［出勤する］と［退勤する］を押したときにstateの値を更新し、その値を画面に表示してください。
:::

::: {#ex02-23-target .exercise-target}
**修正対象ファイル**

`ex2-question/src/components/Q2_3.tsx`
:::

::: {#ex02-23-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト2.3節（87〜94ページ）

`ch02-basic/src/components/Sample2_3.tsx`

`useState` のインポート、stateの定義、更新用関数を使った画面表示の更新方法を確認してください。
:::

::: {#ex02-23-steps-title .heading level="minor"}
作業手順
:::

::: {#ex02-23-step-a .paragraph keep-lines="true"}
**a. Hookの読み込み**<br>
Reactから `useState` をインポートしてください。
:::

::: {#ex02-23-step-b .paragraph keep-lines="true"}
**b. 勤怠状況の定義**<br>
`useState` を使い、勤怠状況を管理する `workState` を定義してください。初期値は「未出勤」、更新用関数名は `setWorkState` とします。
:::

::: {#ex02-23-step-c .paragraph keep-lines="true"}
**c. 出勤処理**<br>
`workStart` 関数内で、勤怠状況を「出勤中」に更新してください。
:::

::: {#ex02-23-step-d .paragraph keep-lines="true"}
**d. 退勤処理**<br>
`workEnd` 関数内で、勤怠状況を「退勤済み」に更新してください。
:::

::: {#ex02-23-step-e .paragraph keep-lines="true"}
**e. 現在の状況の表示**<br>
勤怠状況欄の「未設定」を、`workState` の値に置き換えてください。
:::

::: {#ex02-23-step-f .paragraph keep-lines="true"}
**f. ボタンと関数の対応の確認**<br>
［出勤する］を押すと `workStart`、［退勤する］を押すと `workEnd` が実行されるように用意されています。各ボタンに指定されている関数名を確認してください。ボタンのイベントの詳しい記述方法は次の節で学習するため、変更する必要はありません。
:::

::: {#ex02-23-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-23-check .paragraph}
ブラウザーで［2.3 出勤・退勤に応じて勤怠状況を更新する］を選択してください。初期表示が「未出勤」であることを確認し、［出勤する］、［退勤する］の順に押してください。勤怠状況が「未出勤」→「出勤中」→「退勤済み」の順に変わることを確認してください。
:::

![［出勤する］を押したときの勤怠状況の修正前と修正後](assets/ex02-23-comparison.png){#ex02-23-comparison}

![初期表示と［出勤する］、［退勤する］を押した直後の画面](assets/ex02-23-states.png){#ex02-23-states}

::::

:::: {#page-6 .source-page}

::: {#ex02-24-title .heading}
[演習 2.4. 社員の選択ボタンを実装する]{.s001}
:::

::: {#ex02-24-task .paragraph}
社員の選択画面を作成します。選択中の社員名をstateで管理し、表の［選択］ボタンを押すとその行の氏名が表示され、［選択を解除］を押すと「未選択」に戻るようにしてください。表の基本構成は用意されています。
:::

::: {#ex02-24-target .exercise-target}
**修正対象ファイル**

`ex2-question/src/components/Q2_4.tsx`
:::

::: {#ex02-24-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト2.4節（100〜107ページ）

`ch02-basic/src/components/Sample2_4.tsx`

引数を受け取る共通の関数の定義、アロー関数を使ったイベントの設定、stateの更新方法を確認してください。
:::

::: {#ex02-24-steps-title .heading level="minor"}
作業手順
:::

::: {#ex02-24-step-a .paragraph keep-lines="true"}
**a. 選択中の社員名の定義**<br>
Reactから `useState` をインポートし、選択中の社員名を管理するstate `selectedName` を定義してください。初期値は「未選択」、更新用関数名は `setSelectedName` とします。
:::

::: {#ex02-24-step-b .paragraph keep-lines="true"}
**b. 選択用の関数の作成**<br>
文字列型の引数 `name` を受け取る `selectEmployee` 関数を作成してください。受け取った氏名で `selectedName` を更新します。
:::

::: {#ex02-24-step-c .paragraph keep-lines="true"}
**c. 解除用の関数の作成**<br>
引数のない `clearSelection` 関数を作成し、`selectedName` を「未選択」に戻してください。
:::

::: {#ex02-24-step-d .paragraph keep-lines="true"}
**d. 選択中の社員の表示**<br>
「選択中の社員：未選択」の「未選択」を、`selectedName` の値に置き換えてください。
:::

::: {#ex02-24-step-e .paragraph keep-lines="true"}
**e. 田中さんの選択**<br>
田中 太郎の行の［選択］ボタンに、クリック時に `selectEmployee` を呼び出し、氏名「田中 太郎」を渡す処理を記述してください。
:::

::: {#ex02-24-step-f .paragraph keep-lines="true"}
**f. 鈴木さんの選択**<br>
鈴木 花子の行の［選択］ボタンにも同様の処理を記述してください。渡す氏名は「鈴木 花子」とします。
:::

::: {#ex02-24-step-g .paragraph keep-lines="true"}
**g. 選択解除**<br>
［選択を解除］ボタンをクリックすると `clearSelection` が実行されるようにしてください。
:::

::: {#ex02-24-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-24-check .paragraph}
ブラウザーで［2.4 社員の選択ボタンを実装する］を選択してください。初期表示が「選択中の社員：未選択」であることを確認し、田中 太郎の行の［選択］、鈴木 花子の行の［選択］、［選択を解除］の順に押してください。選択中の社員が「田中 太郎」→「鈴木 花子」→「未選択」の順に変わることを確認してください。
:::

![田中 太郎の行で［選択］を押したときの修正前と修正後](assets/ex02-24-comparison.png){#ex02-24-comparison}

![初期表示から2人を順に選択し、［選択を解除］を押すまでの画面](assets/ex02-24-states.png){#ex02-24-states}

::::

:::: {#page-7 .source-page}

::: {#ex02-25-title .heading}
[演習 2.5. 在席状況に応じて案内とボタンを切り替える]{.s001}
:::

::: {#ex02-25-task .paragraph}
社員の在席状況をstateで管理します。在席中と離席中で表示内容・文字色・操作できるボタンを切り替え、離席中だけ緊急連絡の案内を表示してください。
:::

::: {#ex02-25-target .exercise-target}
**修正対象ファイル**

`ex2-question/src/components/Q2_5.tsx`
:::

::: {#ex02-25-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト2.5節（112〜119ページ）

`ch02-basic/src/components/Sample2_5.tsx`

if文、三項演算子、論理AND演算子、`disabled` を組み合わせて、状態に応じた処理と表示を実装する方法を確認してください。
:::

::: {#ex02-25-steps-title .heading level="minor"}
作業手順
:::

::: {#ex02-25-step-a .paragraph keep-lines="true"}
**a. 在席状況の定義**<br>
Reactから `useState` をインポートし、在席中かどうかを管理するstate `isAtDesk` を定義してください。初期値は `true`（在席中）、更新用関数名は `setIsAtDesk` とします。
:::

::: {#ex02-25-step-b .paragraph keep-lines="true"}
**b. 離席処理の実装**<br>
引数のない `markAway` 関数を作成してください。if文を使用し、在席中の場合に限り `isAtDesk` を `false` に更新してください。
:::

::: {#ex02-25-step-c .paragraph keep-lines="true"}
**c. 復席処理の実装**<br>
引数のない `returnToDesk` 関数を作成してください。`isAtDesk` を `true` に更新します。
:::

::: {#ex02-25-step-d .paragraph keep-lines="true"}
**d. 在席状況の表示**<br>
在席状況欄の「未設定」を置き換え、三項演算子を使って在席中は「在席中」、離席中は「離席中」と表示してください。在席中は `text-success fw-bold`、離席中は `text-danger fw-bold` が適用されるよう、文字色のクラスも切り替えてください。
:::

::: {#ex02-25-step-e .paragraph keep-lines="true"}
**e. 離席中の案内**<br>
論理AND演算子（`&&`）を使用し、離席中だけ「緊急の連絡は電話でお願いします。」という案内文を `<p>` 要素で赤字表示してください。文字色のクラスは `text-danger` とします。
:::

::: {#ex02-25-step-f .paragraph keep-lines="true"}
**f. ボタンのイベント設定**<br>
［離席する］をクリックすると `markAway`、［在席に戻る］をクリックすると `returnToDesk` が実行されるようにしてください。
:::

::: {#ex02-25-step-g .paragraph keep-lines="true"}
**g. ボタンの有効・無効**<br>
`disabled` を使用し、離席中は［離席する］、在席中は［在席に戻る］を無効にしてください。
:::

::: {#ex02-25-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-25-check .paragraph}
ブラウザーで［2.5 在席状況に応じて案内とボタンを切り替える］を選択してください。初期表示では緑色の太字で「在席中」が表示され、［在席に戻る］が無効です。［離席する］を押すと赤色の太字で「離席中」と表示され、緊急連絡の案内が赤字で表示されます。［離席する］は無効になります。［在席に戻る］を押すと初期表示に戻り、案内文が消えることを確認してください。
:::

![［離席する］を押したときの在席状況の修正前と修正後](assets/ex02-25-comparison.png){#ex02-25-comparison}

![初期表示と［離席する］、［在席に戻る］を押した直後の画面](assets/ex02-25-states.png){#ex02-25-states}

::::

:::: {#page-8 .source-page}

::: {#ex02-26-title .heading}
[演習 2.6. 社員一覧を表で表示する]{.s001}
:::

::: {#ex02-26-task .paragraph}
4名の社員情報を配列として定義し、社員番号・氏名・部署をテーブル形式で一覧表示してください。社員データ1件に対し、表の行を1行生成します。表の見出しと基本レイアウトは用意されています。
:::

::: {#ex02-26-target .exercise-target}
**修正対象ファイル**

`ex2-question/src/components/Q2_6.tsx`
:::

::: {#ex02-26-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト2.6節（126〜135ページ）

`ch02-basic/src/components/Sample2_6.tsx`

オブジェクトを要素とする配列の定義、`map()` による行の生成、`key` の指定方法を確認してください。
:::

::: {#ex02-26-steps-title .heading level="minor"}
作業手順
:::

::: {#ex02-26-step-a .paragraph keep-lines="true" keep-next="1"}
**a. 社員データの定義**<br>
定数 `employees` を宣言し、次の4件の社員情報をオブジェクトの配列として定義してください。プロパティ名は `id`（社員番号：数値）、`name`（氏名：文字列）、`department`（部署：文字列）とします。
:::

::: {#ex02-26-step-a-table .table}
| id | name | department |
| --- | --- | --- |
| 101 | 田中 太郎 | 開発部 |
| 102 | 鈴木 花子 | 総務部 |
| 103 | 佐藤 健一 | 営業部 |
| 104 | 伊藤 美咲 | 開発部 |
:::

::: {#ex02-26-step-b .paragraph keep-lines="true"}
**b. 社員ごとの行の生成**<br>
`<tbody>` 内の仮の1行を、`employees` を `map()` で処理して社員1件につき1行の `<tr>` を生成する記述に置き換えてください。1件分の社員情報を受け取る変数名は `employee` とします。
:::

::: {#ex02-26-step-c .paragraph keep-lines="true"}
**c. 行の識別**<br>
生成する各 `<tr>` の `key` に、社員番号を指定してください。
:::

::: {#ex02-26-step-d .paragraph keep-lines="true"}
**d. 各列の値の表示**<br>
1行の中に3つの `<td>` を配置し、`employee` の社員番号、氏名、部署の順に値を表示してください。
:::

::: {#ex02-26-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-26-check .paragraph}
ブラウザーで［2.6 社員一覧を表で表示する］を選択してください。修正前の「未設定」の行が、上の表に示した社員情報4件の行に変わり、見出しを除いて4行が表示されることを確認してください。
:::

![社員一覧画面の修正前と修正後](assets/ex02-26-comparison.png){#ex02-26-comparison}

::::

:::: {#page-9 .source-page}

::: {#ex02-27-title .heading}
[演習 2.7. 社員登録フォームと確認欄を作る]{.s001}
:::

::: {#ex02-27-task .paragraph}
社員登録画面に氏名・部署・Reactの経験を入力し、その内容を画面下部の確認欄に表示します。入力項目をstateと連動させ、［入力をクリア］を押したときに初期状態へ戻してください。フォームの基本的なHTML要素と選択肢は用意されています。社員の実際の登録は行いません。
:::

::: {#ex02-27-target .exercise-target}
**修正対象ファイル**

`ex2-question/src/components/Q2_7.tsx`
:::

::: {#ex02-27-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト2.7節（139〜153ページ）

`ch02-basic/src/components/Sample2_7.tsx`

フォーム入力を管理するstateの定義、`value`・`checked`・`onChange` の設定、stateの初期化による入力内容のクリア方法を確認してください。
:::

::: {#ex02-27-steps-title .heading level="minor"}
作業手順
:::

::: {#ex02-27-step-a .paragraph keep-lines="true" keep-next="1"}
**a. フォームのstateの定義**<br>
Reactから `useState` をインポートし、次の3つのstateを定義してください。
:::

::: {#ex02-27-step-a-table .table}
| state名 | 更新用関数名 | 初期値 |
| --- | --- | --- |
| name | setName | 空文字列 |
| department | setDepartment | 「未設定」 |
| hasReactExperience | setHasReactExperience | false |
:::

::: {#ex02-27-step-b .paragraph keep-lines="true"}
**b. 氏名入力**<br>
氏名の `input` に `value` と `onChange` を設定し、入力欄と `name` を連動させてください。
:::

::: {#ex02-27-step-c .paragraph keep-lines="true"}
**c. 部署選択**<br>
部署の `select` に `value` と `onChange` を設定し、選択値と `department` を連動させてください。
:::

::: {#ex02-27-step-d .paragraph keep-lines="true"}
**d. チェックボックス**<br>
Reactの経験を選ぶ `input` に `checked` と `onChange` を設定し、チェックの有無と `hasReactExperience` を連動させてください。
:::

::: {#ex02-27-step-e .paragraph keep-lines="true"}
**e. 入力内容のクリア処理**<br>
引数のない `clearForm` 関数を作成し、3つのstateをそれぞれaの初期値に戻してください。［入力をクリア］ボタンをクリックしたときに、この関数が実行されるようにしてください。
:::

::: {#ex02-27-step-f .paragraph keep-lines="true"}
**f. 確認欄の表示**<br>
氏名と部署を確認欄に表示してください。氏名が空文字列の場合は「未入力」と表示します。Reactの経験は三項演算子で「あり」と「なし」を切り替えてください。
:::

::: {#ex02-27-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-27-check .paragraph}
ブラウザーで［2.7 社員登録フォームと確認欄を作る］を選択してください。氏名に「高橋 直人」と入力し、部署で「営業部」を選択して、［Reactの経験あり］にチェックを付けてください。各入力操作の直後に確認欄が更新されることを確認してください。チェックを外すと経験が「なし」に変わり、［入力をクリア］を押すと氏名欄が空、部署が「未設定」、チェックなしとなって確認欄も初期表示に戻ります。
:::

![同じ入力を行ったときの社員登録フォームの修正前と修正後](assets/ex02-27-comparison.png){#ex02-27-comparison}

![氏名・部署・チェックの操作と［入力をクリア］の直後に変わる確認欄](assets/ex02-27-states.png){#ex02-27-states}

::::
