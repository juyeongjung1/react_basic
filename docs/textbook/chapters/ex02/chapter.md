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
● 演習2.4　10分
:::

::: {#ex02-time-25 .paragraph}
● 演習2.5　15分
:::

::: {#ex02-time-26 .paragraph}
● 演習2.6　10分
:::

::: {#ex02-time-27 .paragraph}
● 演習2.7　15分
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

::: {#ex02-setup-terminal .paragraph numbered="true"}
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
社員管理システムのトップ画面を作成します。システム名と利用者向けの案内文を、用意された定数の値で表示してください。
:::

::: {#ex02-21-target .exercise-target}
**修正対象ファイル**

`ex2-question/src/components/Q2_1.tsx`
:::

::: {#ex02-21-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト2.1節（66〜69ページ）

`ch01-setup/src/App.tsx`

関数コンポーネント内で定義した変数を、JSXの見出しや段落に表示する方法を確認してください。
:::

::: {#ex02-21-steps-title .heading level="minor"}
作業手順
:::

::: {#ex02-21-step-a .paragraph keep-lines="true"}
**a. 表示する値の確認**<br>
定数 `systemName` に「社員管理システム」、`guideMessage` に「社員情報と勤怠状況を確認できます。」が設定されていることを確認してください。
:::

::: {#ex02-21-step-b .paragraph keep-lines="true"}
**b. システム名の表示**<br>
`<h1>` の「未設定」を、`systemName` の値を表示するJSXの式に置き換えてください。
:::

::: {#ex02-21-step-c .paragraph keep-lines="true"}
**c. 案内文の表示**<br>
`<p>` の「未設定」を、`guideMessage` の値を表示するJSXの式に置き換えてください。
:::

::: {#ex02-21-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-21-check .paragraph}
ブラウザーで［2.1 社員管理システムのトップ画面を作る］を選択してください。見出しと案内文が修正前の「未設定」から、次のように変わることを確認してください。
:::

![トップ画面の修正前と修正後](assets/ex02-21-comparison.png){#ex02-21-comparison}

::::

:::: {#page-4 .source-page}

::: {#ex02-22-title .heading}
[演習 2.2. プロフィール画面に社員情報を表示する]{.s001}
:::

::: {#ex02-22-task .paragraph}
社員情報画面に、氏名・部署・出勤場所・プロフィール画像を表示します。表示内容と画像の属性には、社員情報オブジェクト `employee` の値を使ってください。［オフィス］と［リモートワーク］を押したときに出勤場所、画像、文字色の値を切り替える処理は用意されています。
:::

::: {#ex02-22-target .exercise-target}
**修正対象ファイル**

`ex2-question/src/components/Q2_2.tsx`
:::

::: {#ex02-22-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト2.2節（76〜83ページ）

`ch02-basic/src/components/Sample2_2.tsx`

商品情報オブジェクトのプロパティの表示、画像の `src`・`alt`、`className` に変数を設定する方法を確認してください。
:::

::: {#ex02-22-steps-title .heading level="minor"}
作業手順
:::

::: {#ex02-22-step-a .paragraph keep-lines="true"}
**a. プロフィール画像の設定**<br>
`<img>` の `src` に `employee.photoUrl`、`alt` に `employee.name` を指定してください。
:::

::: {#ex02-22-step-b .paragraph keep-lines="true"}
**b. 氏名と部署の表示**<br>
氏名と部署の「未設定」を、それぞれ `employee.name` と `employee.department` の値に置き換えてください。
:::

::: {#ex02-22-step-c .paragraph keep-lines="true"}
**c. 出勤場所の表示**<br>
出勤場所の「未設定」を、`employee.workLocation` の値に置き換えてください。
:::

::: {#ex02-22-step-d .paragraph keep-lines="true"}
**d. 出勤場所の文字色**<br>
出勤場所を表示する `<p>` の `className` に `employee.workLocationClass` を指定してください。
:::

::: {#ex02-22-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-22-check .paragraph}
ブラウザーで［2.2 プロフィール画面に社員情報を表示する］を選択してください。初期表示でプロフィール画像と氏名・部署が表示され、出勤場所が「未設定」であることを確認してください。［オフィス］を押すと出勤場所が青色の太字で「新宿オフィス」に、続けて［リモートワーク］を押すと赤色の太字で「在宅勤務」に変わります。各ボタンを押した直後に、プロフィール画像も切り替わることを確認してください。
:::

![［オフィス］を押したときの社員情報画面の修正前と修正後](assets/ex02-22-comparison.png){#ex02-22-comparison}

![初期表示から［オフィス］、［リモートワーク］を押すたびに変化する社員情報画面](assets/ex02-22-states.png){#ex02-22-states}

::: {#ex02-22-check-detail .paragraph}
`<img>` の `alt` に「田中 太郎」が指定されることもソースコードで確認してください。
:::

::::

:::: {#page-5 .source-page}

::: {#ex02-23-title .heading}
[演習 2.3. 出勤・退勤に応じて勤怠状況を更新する]{.s001}
:::

::: {#ex02-23-task .paragraph}
勤怠画面に現在の勤怠状況を表示します。［出勤する］と［退勤する］を押したときに状況を更新し、表示に反映してください。
:::

::: {#ex02-23-target .exercise-target}
**修正対象ファイル**

`ex2-question/src/components/Q2_3.tsx`
:::

::: {#ex02-23-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト2.3節（87〜94ページ）

`ch02-basic/src/components/Sample2_3.tsx`

商品の数量を `useState` で管理し、更新用の関数で値を更新して画面に反映する方法を確認してください。
:::

::: {#ex02-23-steps-title .heading level="minor"}
作業手順
:::

::: {#ex02-23-step-a .paragraph keep-lines="true"}
**a. 使用するHookの確認**<br>
`useState` が `react` からインポートされていることを確認してください。
:::

::: {#ex02-23-step-b .paragraph keep-lines="true"}
**b. 勤怠状況の定義**<br>
仮の宣言を `useState` に置き換え、`workState` の初期値を「未出勤」としてください。更新用関数名は `setWorkState` とします。
:::

::: {#ex02-23-step-c .paragraph keep-lines="true"}
**c. 出勤処理**<br>
`workStart` で勤怠状況を「出勤中」に更新してください。
:::

::: {#ex02-23-step-d .paragraph keep-lines="true"}
**d. 退勤処理**<br>
`workEnd` で勤怠状況を「退勤済み」に更新してください。
:::

::: {#ex02-23-step-e .paragraph keep-lines="true"}
**e. 現在の状況の表示**<br>
勤怠状況欄の「未設定」を、`workState` の値に置き換えてください。
:::

::: {#ex02-23-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-23-check .paragraph}
ブラウザーで［2.3 出勤・退勤に応じて勤怠状況を更新する］を選択してください。初期表示が「未出勤」であることを確認し、［出勤する］、［退勤する］の順に押してください。
:::

![［出勤する］を押したときの勤怠状況の修正前と修正後](assets/ex02-23-comparison.png){#ex02-23-comparison}

![初期表示と［出勤する］、［退勤する］を押した直後の画面](assets/ex02-23-states.png){#ex02-23-states}

::: {#ex02-23-check-detail .paragraph}
勤怠状況が「未出勤」→「出勤中」→「退勤済み」の順に変わることを確認してください。
:::

::::

:::: {#page-6 .source-page}

::: {#ex02-24-title .heading}
[演習 2.4. 社員の選択ボタンを実装する]{.s001}
:::

::: {#ex02-24-task .paragraph}
社員の選択画面を作ります。表の［選択］ボタンを押すとその行の氏名が表示され、［選択を解除］を押すと「未選択」に戻るようにしてください。
:::

::: {#ex02-24-target .exercise-target}
**修正対象ファイル**

`ex2-question/src/components/Q2_4.tsx`
:::

::: {#ex02-24-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト2.4節（100〜107ページ）

`ch02-basic/src/components/Sample2_4.tsx`

ボタンの `onClick` にアロー関数を指定して引数を渡す方法と、引数のない関数を指定する方法を確認してください。
:::

::: {#ex02-24-steps-title .heading level="minor"}
作業手順
:::

::: {#ex02-24-step-a .paragraph keep-lines="true"}
**a. 選択用の関数の確認**<br>
`selectEmployee` が引数の氏名で `selectedName` を更新することを確認してください。
:::

::: {#ex02-24-step-b .paragraph keep-lines="true"}
**b. 解除用の関数の確認**<br>
`clearSelection` が表示を「未選択」に戻すことを確認してください。
:::

::: {#ex02-24-step-c .paragraph keep-lines="true"}
**c. 田中さんの選択**<br>
田中 太郎の行の［選択］に `onClick` を追加し、クリック時に `selectEmployee` に「田中 太郎」を渡してください。
:::

::: {#ex02-24-step-d .paragraph keep-lines="true"}
**d. 鈴木さんの選択**<br>
鈴木 花子の行の［選択］に `onClick` を追加し、クリック時に `selectEmployee` に「鈴木 花子」を渡してください。
:::

::: {#ex02-24-step-e .paragraph keep-lines="true"}
**e. 選択解除**<br>
［選択を解除］の `onClick` に `clearSelection` を指定してください。
:::

::: {#ex02-24-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-24-check .paragraph}
ブラウザーで［2.4 社員の選択ボタンを実装する］を選択してください。田中 太郎の行の［選択］、鈴木 花子の行の［選択］、［選択を解除］の順に押してください。
:::

![田中 太郎の行で［選択］を押したときの修正前と修正後](assets/ex02-24-comparison.png){#ex02-24-comparison}

![初期表示から2人を順に選択し、［選択を解除］を押すまでの画面](assets/ex02-24-states.png){#ex02-24-states}

::: {#ex02-24-check-detail .paragraph}
「選択中の社員」が「田中 太郎」→「鈴木 花子」→「未選択」の順に変わることを確認してください。
:::

::::

:::: {#page-7 .source-page}

::: {#ex02-25-title .heading}
[演習 2.5. 在席状況に応じて案内とボタンを切り替える]{.s001}
:::

::: {#ex02-25-task .paragraph}
在席状況の画面を作ります。在席中と離席中で表示と操作できるボタンを切り替え、離席中だけ緊急連絡の案内を表示してください。
:::

::: {#ex02-25-target .exercise-target}
**修正対象ファイル**

`ex2-question/src/components/Q2_5.tsx`
:::

::: {#ex02-25-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト2.5節（112〜119ページ）

`ch02-basic/src/components/Sample2_5.tsx`

商品の在庫数に応じて処理を行うif文、三項演算子、論理AND演算子、`disabled` の指定方法を確認してください。
:::

::: {#ex02-25-steps-title .heading level="minor"}
作業手順
:::

::: {#ex02-25-step-a .paragraph keep-lines="true"}
**a. 初期値の確認**<br>
`isAtDesk` の初期値が `true` であることを確認してください。
:::

::: {#ex02-25-step-b .paragraph keep-lines="true"}
**b. 離席処理の実装**<br>
`markAway` で `if` を使い、在席中のときだけ `isAtDesk` を `false` に更新してください。
:::

::: {#ex02-25-step-c .paragraph keep-lines="true"}
**c. 在席状況の表示**<br>
三項演算子で「在席中」と「離席中」を表示し、文字色のクラスを `text-success fw-bold` と `text-danger fw-bold` に切り替えてください。
:::

::: {#ex02-25-step-d .paragraph keep-lines="true"}
**d. 離席中の案内**<br>
`&&` を使い、離席中だけ「緊急の連絡は電話でお願いします。」を赤字で表示してください。
:::

::: {#ex02-25-step-e .paragraph keep-lines="true"}
**e. ボタンの有効・無効**<br>
`disabled` を使い、離席中は［離席する］、在席中は［在席に戻る］を無効にしてください。
:::

::: {#ex02-25-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-25-check .paragraph}
ブラウザーで［2.5 在席状況に応じて案内とボタンを切り替える］を選択してください。初期表示を確認し、［離席する］、［在席に戻る］の順に押してください。
:::

![［離席する］を押したときの在席状況の修正前と修正後](assets/ex02-25-comparison.png){#ex02-25-comparison}

![初期表示と［離席する］、［在席に戻る］を押した直後の画面](assets/ex02-25-states.png){#ex02-25-states}

::: {#ex02-25-check-detail .paragraph}
在席中は緑色で［在席に戻る］が無効になり、離席中は赤色で緊急連絡の案内が表示され、［離席する］が無効になることを確認してください。在席に戻ると案内が消えます。
:::

::::

:::: {#page-8 .source-page}

::: {#ex02-26-title .heading}
[演習 2.6. 社員一覧を表で表示する]{.s001}
:::

::: {#ex02-26-task .paragraph}
社員一覧画面を作ります。配列の各社員について、社員番号・氏名・部署を表の1行に表示してください。
:::

::: {#ex02-26-target .exercise-target}
**修正対象ファイル**

`ex2-question/src/components/Q2_6.tsx`
:::

::: {#ex02-26-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト2.6節（126〜135ページ）

`ch02-basic/src/components/Sample2_6.tsx`

商品配列を `map()` で処理して表の行を生成する方法と、`key` の指定方法を確認してください。
:::

::: {#ex02-26-steps-title .heading level="minor"}
作業手順
:::

::: {#ex02-26-step-a .paragraph keep-lines="true"}
**a. 社員データの確認**<br>
`employees` に社員情報が4件格納されていることを確認してください。
:::

::: {#ex02-26-step-b .paragraph keep-lines="true"}
**b. 表の構成の確認**<br>
`<thead>` に「社員番号」「氏名」「部署」の見出しがあることを確認してください。
:::

::: {#ex02-26-step-c .paragraph keep-lines="true"}
**c. 社員ごとの行の生成**<br>
`<tbody>` 内で `employees` を `map()` で処理し、1件につき `<tr>` を1行生成してください。1件分の変数名は `employee` とします。
:::

::: {#ex02-26-step-d .paragraph keep-lines="true"}
**d. 行の識別**<br>
各 `<tr>` の `key` に、一意な `employee.id` を指定してください。
:::

::: {#ex02-26-step-e .paragraph keep-lines="true"}
**e. 各列の値の表示**<br>
各セルの「未設定」を、`employee` の `id`、`name`、`department` の値に置き換えてください。
:::

::: {#ex02-26-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-26-check .paragraph}
ブラウザーで［2.6 社員一覧を表で表示する］を選択してください。修正前の「未設定」の行が、社員情報4件の行に変わることを確認してください。
:::

![社員一覧画面の修正前と修正後](assets/ex02-26-comparison.png){#ex02-26-comparison}

::::

:::: {#page-9 .source-page}

::: {#ex02-27-title .heading}
[演習 2.7. 社員登録フォームと確認欄を作る]{.s001}
:::

::: {#ex02-27-task .paragraph}
社員登録画面に、氏名・部署・Reactの経験を入力できるようにします。入力を変えるたびに、フォームの下の確認欄を更新してください。
:::

::: {#ex02-27-target .exercise-target}
**修正対象ファイル**

`ex2-question/src/components/Q2_7.tsx`
:::

::: {#ex02-27-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト2.7節（139〜153ページ）

`ch02-basic/src/components/Sample2_7.tsx`

テキスト入力・セレクトボックス・チェックボックスをstateと連動させ、入力内容を確認欄に表示する方法を確認してください。
:::

::: {#ex02-27-steps-title .heading level="minor"}
作業手順
:::

::: {#ex02-27-step-a .paragraph keep-lines="true"}
**a. フォームの初期値の確認**<br>
`name`、`department`、`hasReactExperience` と、それぞれの更新用関数を確認してください。
:::

::: {#ex02-27-step-b .paragraph keep-lines="true"}
**b. 氏名入力**<br>
氏名の `input` に `value` と `onChange` を指定し、入力値と `name` を連動させてください。
:::

::: {#ex02-27-step-c .paragraph keep-lines="true"}
**c. 部署選択**<br>
部署の `select` に `value` と `onChange` を指定し、選択値と `department` を連動させてください。
:::

::: {#ex02-27-step-d .paragraph keep-lines="true"}
**d. チェックボックス**<br>
Reactの経験を選ぶ `input` に `checked` と `onChange` を指定し、チェックの有無と `hasReactExperience` を連動させてください。
:::

::: {#ex02-27-step-e .paragraph keep-lines="true"}
**e. 初期値に戻す操作の確認**<br>
［入力をクリア］が `clearForm` を呼び、3つのstateを初期値に戻すことを確認してください。
:::

::: {#ex02-27-step-f .paragraph keep-lines="true"}
**f. 確認欄の表示**<br>
氏名と部署を確認欄に表示し、氏名が空なら「未入力」としてください。Reactの経験は三項演算子で「あり」と「なし」に切り替えてください。
:::

::: {#ex02-27-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-27-check .paragraph}
ブラウザーで［2.7 社員登録フォームと確認欄を作る］を選択してください。氏名に「高橋 直人」と入力し、部署で「営業部」を選択して、［Reactの経験あり］をチェックしてください。確認欄に入力内容が反映されることを確認してください。
:::

![同じ入力を行ったときの社員登録フォームの修正前と修正後](assets/ex02-27-comparison.png){#ex02-27-comparison}

::: {#ex02-27-check-detail .paragraph}
チェックを外すと確認欄のReactの経験が「なし」に変わります。［入力をクリア］を押すと、氏名欄が空、部署が「未設定」、チェックなしとなり、確認欄も初期表示に戻ることを確認してください。
:::

![氏名・部署・チェックの操作と［入力をクリア］の直後に変わる確認欄](assets/ex02-27-states.png){#ex02-27-states}

::::
