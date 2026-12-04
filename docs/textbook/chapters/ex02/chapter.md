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
完成サンプルは `ex02/sample`、修正するプロジェクトは `ex02/question` です。それぞれ `package.json` があるフォルダーで実行してください。
:::

::: {#ex02-setup-commands .code}
```powershell
npm install
npm run dev
```
:::

::: {#ex02-setup-urls .paragraph}
`npm install` は初回だけ行います。ターミナルの `Local` に表示されたURLを開き、メニューから演習を選択してください。修正箇所は問題文と同じ記号のコメントで示します。
:::

::::

:::: {#page-3 .source-page}

::: {#ex02-21-title .heading}
[演習 2.1. 社員管理システムのトップ画面を作る]{.s001}
:::

::: {#ex02-21-task .paragraph}
社員管理システムのトップ画面を作成します。システム名と利用者向けの案内文を、用意された定数の値で表示してください。
:::

::: {#ex02-21-target .paragraph}
**修正対象ファイル**　`ex02/question/src/components/Q2_1.tsx`
:::

::: {#ex02-21-sample .paragraph}
**参考サンプル**　`ex02/sample/src/components/Sample2_1.tsx`。勤怠確認画面の見出しと案内文が、定数からどの要素に表示されるかを確認してください。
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
ブラウザーで「2.1」を開き、次のように表示されることを確認してください。
:::

::: {#ex02-21-check-table .table}
| 確認する場所 | 期待する結果 |
| --- | --- |
| 見出し | 社員管理システム |
| 案内文 | 社員情報と勤怠状況を確認できます。 |
:::

::::

:::: {#page-4 .source-page}

::: {#ex02-22-title .heading}
[演習 2.2. プロフィール画面に社員情報を表示する]{.s001}
:::

::: {#ex02-22-task .paragraph}
社員情報画面に、氏名・部署・出勤場所・プロフィール画像を表示します。表示内容と画像の属性には、社員情報オブジェクト `employee` の値を使ってください。
:::

::: {#ex02-22-target .paragraph}
**修正対象ファイル**　`ex02/question/src/components/Q2_2.tsx`
:::

::: {#ex02-22-sample .paragraph}
**参考サンプル**　`ex02/sample/src/components/Sample2_2.tsx`。プロフィール画像と出勤場所の文字色に指定しているプロパティを確認してください。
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
ブラウザーで「2.2」を開き、社員情報と画像を確認してください。
:::

::: {#ex02-22-check-table .table}
| 確認する場所 | 期待する結果 |
| --- | --- |
| プロフィール画像 | 画像が表示され、`alt` に「田中 太郎」が指定されている |
| 氏名・部署 | 田中 太郎・開発部 |
| 出勤場所 | 新宿オフィスが青色の太字で表示される |
:::

::::

:::: {#page-5 .source-page}

::: {#ex02-23-title .heading}
[演習 2.3. 出勤・退勤に応じて勤怠状況を更新する]{.s001}
:::

::: {#ex02-23-task .paragraph}
勤怠画面に現在の勤怠状況を表示します。［出勤する］と［退勤する］を押したときに状況を更新し、表示に反映してください。
:::

::: {#ex02-23-target .paragraph}
**修正対象ファイル**　`ex02/question/src/components/Q2_3.tsx`
:::

::: {#ex02-23-sample .paragraph}
**参考サンプル**　`ex02/sample/src/components/Sample2_3.tsx`。勤務開始と勤務終了の各ボタンを押し、同じstateを二つの関数が更新する流れを確認してください。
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
ブラウザーで「2.3」を開き、各ボタンを押して表示を確認してください。
:::

::: {#ex02-23-check-table .table}
| 操作 | 勤怠状況の表示 |
| --- | --- |
| 初期表示 | 未出勤 |
| ［出勤する］を押す | 出勤中 |
| ［退勤する］を押す | 退勤済み |
:::

::::

:::: {#page-6 .source-page}

::: {#ex02-24-title .heading}
[演習 2.4. 社員の選択ボタンを実装する]{.s001}
:::

::: {#ex02-24-task .paragraph}
社員の選択画面を作ります。表の［選択］ボタンを押すとその行の氏名が表示され、［選択を解除］を押すと「未選択」に戻るようにしてください。
:::

::: {#ex02-24-target .paragraph}
**修正対象ファイル**　`ex02/question/src/components/Q2_4.tsx`
:::

::: {#ex02-24-sample .paragraph}
**参考サンプル**　`ex02/sample/src/components/Sample2_4.tsx`。各行のボタンが関数に渡す引数と、選択解除ボタンの指定方法を確認してください。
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
ブラウザーで「2.4」を開き、表示が次のように変わることを確認してください。
:::

::: {#ex02-24-check-table .table}
| 操作 | 選択中の社員 |
| --- | --- |
| 田中 太郎の行で［選択］ | 田中 太郎 |
| 鈴木 花子の行で［選択］ | 鈴木 花子 |
| ［選択を解除］ | 未選択 |
:::

::::

:::: {#page-7 .source-page}

::: {#ex02-25-title .heading}
[演習 2.5. 在席状況に応じて案内とボタンを切り替える]{.s001}
:::

::: {#ex02-25-task .paragraph}
在席状況の画面を作ります。在席中と離席中で表示と操作できるボタンを切り替え、離席中だけ緊急連絡の案内を表示してください。
:::

::: {#ex02-25-target .paragraph}
**修正対象ファイル**　`ex02/question/src/components/Q2_5.tsx`
:::

::: {#ex02-25-sample .paragraph}
**参考サンプル**　`ex02/sample/src/components/Sample2_5.tsx`。離席中から在席に戻り、再び離席してください。案内文と二つのボタンの状態を確認します。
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
ブラウザーで「2.5」を開き、次の順に確認してください。
:::

::: {#ex02-25-check-table .table}
| 操作 | 期待する結果 |
| --- | --- |
| 初期表示 | 「在席中」が緑色。［在席に戻る］は無効 |
| ［離席する］を押す | 「離席中」と緊急連絡の案内が赤字で表示される。［離席する］は無効 |
| ［在席に戻る］を押す | 「在席中」に戻り、緊急連絡の案内が消える |
:::

::::

:::: {#page-8 .source-page}

::: {#ex02-26-title .heading}
[演習 2.6. 社員一覧を表で表示する]{.s001}
:::

::: {#ex02-26-task .paragraph}
社員一覧画面を作ります。配列の各社員について、社員番号・氏名・部署を表の1行に表示してください。
:::

::: {#ex02-26-target .paragraph}
**修正対象ファイル**　`ex02/question/src/components/Q2_6.tsx`
:::

::: {#ex02-26-sample .paragraph}
**参考サンプル**　`ex02/sample/src/components/Sample2_6.tsx`。配列の1件から表の1行を生成する処理と、一意な `key` の指定を確認してください。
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
ブラウザーで「2.6」を開き、次の4件が表示されることを確認してください。
:::

::: {#ex02-26-check-table .table}
| 社員番号 | 氏名 | 部署 |
| --- | --- | --- |
| 101 | 田中 太郎 | 開発部 |
| 102 | 鈴木 花子 | 総務部 |
| 103 | 佐藤 健一 | 営業部 |
| 104 | 伊藤 美咲 | 開発部 |
:::

::::

:::: {#page-9 .source-page}

::: {#ex02-27-title .heading}
[演習 2.7. 社員登録フォームと確認欄を作る]{.s001}
:::

::: {#ex02-27-task .paragraph}
社員登録画面に、氏名・部署・Reactの経験を入力できるようにします。入力を変えるたびに、フォームの下の確認欄を更新してください。
:::

::: {#ex02-27-target .paragraph}
**修正対象ファイル**　`ex02/question/src/components/Q2_7.tsx`
:::

::: {#ex02-27-sample .paragraph}
**参考サンプル**　`ex02/sample/src/components/Sample2_7.tsx`。各入力欄を操作し、下の確認欄と［入力をクリア］の動作を確かめてください。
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
ブラウザーで「2.7」を開き、次の操作で確認欄が変わることを確かめてください。
:::

::: {#ex02-27-check-table .table}
| 操作 | 期待する結果 |
| --- | --- |
| 「高橋 直人」と入力し、営業部を選び、［Reactの経験あり］をチェック | 確認欄に「高橋 直人」「営業部」「あり」が表示される |
| チェックを外す | Reactの経験が「なし」に変わる |
| ［入力をクリア］を押す | 氏名欄は空、部署は未設定、チェックなし。確認欄も初期表示に戻る |
:::

::::
