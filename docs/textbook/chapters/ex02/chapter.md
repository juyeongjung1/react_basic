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
各節のサンプルを動かして構文や処理の流れを読み取ります。続いて、穴埋め版で必要な式や属性を書き、ブラウザーで結果を確かめます。
:::

::: {#ex02-time-title .heading}
[予想所要時間]{.s001}
:::

::: {#ex02-time .paragraph}
2.1は5分、2.2〜2.4は各10分、2.5は15分、2.6は10分、2.7は15分です。
:::

::: {#ex02-setup-title .heading}
[使用するプロジェクトと準備]{.s001}
:::

::: {#ex02-setup-projects .paragraph}
完成サンプルは `ch02-basic`、穴埋め版は `ch02-basic-q` を使います。VS Codeで各フォルダーの `package.json` がある場所を開き、それぞれ別のターミナルで起動してください。`npm install` は各フォルダーの初回だけ実行します。
:::

::: {#ex02-setup-commands .code}
```powershell
npm install
npm run dev
```
:::

::: {#ex02-setup-urls .paragraph}
ターミナルに表示された `Local` のURLをそれぞれ開いてください。画面上部に「第2章の完成サンプル」または「第2章の確認演習」と表示されます。節番号は両方のメニューに共通です。
:::

::: {#ex02-workflow-title .heading level="minor"}
進め方
:::

::: {#ex02-workflow .paragraph}
各演習の対象ファイルに同じ記号のコメントがあります。「確認」では既存のコードを読み、「実装」では指定された位置にコードを書いてください。保存したら、穴埋め版のブラウザーで指定の節を選んで動作を確かめます。
:::

::::

:::: {#page-3 .source-page}

::: {#ex02-21-title .heading}
[演習 2.1. 変数をJSXに表示する]{.s001}
:::

::: {#ex02-21-sample-title .heading level="minor"}
サンプル
:::

::: {#ex02-21-sample .paragraph}
`ch02-basic/src/components/Sample2_1.tsx` が対象です。2.1を開き、見出しに「社員管理システム」、その下に「社員情報を確認できます。」が表示されることを確認してください。画面の2つの文字列が、どの変数から渡されているかを読み取ります。
:::

::: {#ex02-21-task-title .heading level="minor"}
穴埋め問題
:::

::: {#ex02-21-task .paragraph}
`ch02-basic-q/src/components/Q2_1.tsx` を開いてください。
:::

::: {#ex02-21-step-1 .paragraph numbered="true"}
➀ 確認　関数コンポーネントの宣言と、JSXを返す `return` の位置を確認してください。
:::

::: {#ex02-21-step-2 .paragraph numbered="true"}
➁ 実装　見出しの「未設定」を、`systemName` の値を表示するJSXの式に置き換えてください。
:::

::: {#ex02-21-step-3 .paragraph numbered="true"}
➂ 実装　案内文の「未設定」を、`guideMessage` の値を表示するJSXの式に置き換えてください。
:::

::: {#ex02-21-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-21-check-table .table}
| 確認する場所 | 期待する結果 |
| --- | --- |
| 見出し | 社員管理システム |
| 案内文 | 社員情報を確認できます。 |
:::

::::

:::: {#page-4 .source-page}

::: {#ex02-22-title .heading}
[演習 2.2. 商品情報を表示し、属性を設定する]{.s001}
:::

::: {#ex02-22-sample-title .heading level="minor"}
サンプル
:::

::: {#ex02-22-sample .paragraph}
`ch02-basic/src/components/Sample2_2.tsx` が対象です。2.2を開き、ノートの画像と250円×2個の合計500円を確認してください。商品オブジェクトのプロパティを、画像の属性と本文のどちらにも使っている箇所を探します。
:::

::: {#ex02-22-task-title .heading level="minor"}
穴埋め問題
:::

::: {#ex02-22-task .paragraph}
`ch02-basic-q/src/components/Q2_2.tsx` を開いてください。
:::

::: {#ex02-22-step-1 .paragraph numbered="true"}
➀ 実装　画像の `src` と `alt` を追加し、`product` の `imagePath` と `name` をそれぞれ指定してください。
:::

::: {#ex02-22-step-2 .paragraph numbered="true"}
➁ 実装　商品名、単価、数量の「未設定」を、`product` の `name` と `price`、変数 `quantity` の値に置き換えてください。
:::

::: {#ex02-22-step-3 .paragraph numbered="true"}
➂ 実装　合計の「未設定」を、単価と数量を掛けた結果に置き換えてください。
:::

::: {#ex02-22-step-4 .paragraph numbered="true"}
➃ 実装　合計の `<p>` に `className` を追加し、`textClass` の値を指定してください。
:::

::: {#ex02-22-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-22-check-table .table}
| 確認する場所 | 期待する結果 |
| --- | --- |
| 画像と代替テキスト | ノートの画像が表示され、`alt` の値が「ノート」になる |
| 商品情報 | 商品名はノート、単価は300円、数量は3個 |
| 合計 | 900円が青色の太字で表示される |
:::

::::

:::: {#page-5 .source-page}

::: {#ex02-23-title .heading}
[演習 2.3. useStateで商品の数量を1個ずつ増やす]{.s001}
:::

::: {#ex02-23-sample-title .heading level="minor"}
サンプル
:::

::: {#ex02-23-sample .paragraph}
`ch02-basic/src/components/Sample2_3.tsx` が対象です。2.3で［1個追加］を押し、数量と合計が同時に変わることを確認してください。ボタンから `addOne` が呼ばれ、stateが更新される流れを追います。
:::

::: {#ex02-23-task-title .heading level="minor"}
穴埋め問題
:::

::: {#ex02-23-task .paragraph}
`ch02-basic-q/src/components/Q2_3.tsx` を開いてください。
:::

::: {#ex02-23-step-1 .paragraph numbered="true"}
➀ 確認　`useState` を `react` からインポートしていることを確認してください。
:::

::: {#ex02-23-step-2 .paragraph numbered="true"}
➁ 実装　数量の宣言を `useState` に置き換えてください。初期値を1、stateを `quantity`、更新用関数を `setQuantity` とします。
:::

::: {#ex02-23-step-3 .paragraph numbered="true"}
➂ 実装　`addOne` の仮の代入を、`setQuantity` で数量を1増やす処理に置き換えてください。
:::

::: {#ex02-23-step-4 .paragraph numbered="true"}
➃ 実装　数量欄の `xxx` に数量を、合計欄の `yyy` に単価と数量を掛けた結果を表示してください。
:::

::: {#ex02-23-step-5 .paragraph numbered="true"}
➄ 確認　［1個追加］の `onClick` に `addOne` が指定されていることを確認してください。
:::

::: {#ex02-23-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-23-check-table .table}
| 操作 | 期待する結果 |
| --- | --- |
| 初期表示 | 数量1個、合計250円 |
| ［1個追加］を1回押す | 数量2個、合計500円 |
| もう1回押す | 数量3個、合計750円 |
:::

::::

:::: {#page-6 .source-page}

::: {#ex02-24-title .heading}
[演習 2.4. 商品の選択イベントを実装する]{.s001}
:::

::: {#ex02-24-sample-title .heading level="minor"}
サンプル
:::

::: {#ex02-24-sample .paragraph}
`ch02-basic/src/components/Sample2_4.tsx` が対象です。2.4の選択ボタンと解除ボタンを押してください。商品名を引数で渡すハンドラーと、引数を受け取らないハンドラーの指定方法を見比べます。
:::

::: {#ex02-24-task-title .heading level="minor"}
穴埋め問題
:::

::: {#ex02-24-task .paragraph}
`ch02-basic-q/src/components/Q2_4.tsx` を開いてください。
:::

::: {#ex02-24-step-1 .paragraph numbered="true"}
➀ 確認　`showSelection` が引数でもらった商品名で `selectedName` を更新することを確認してください。
:::

::: {#ex02-24-step-2 .paragraph numbered="true"}
➁ 確認　`clearSelection` が選択を「未選択」に戻すことを確認してください。
:::

::: {#ex02-24-step-3 .paragraph numbered="true"}
➂ 実装　［ノートを選択］に `onClick` を追加し、クリック時に `showSelection` に「ノート」を渡してください。
:::

::: {#ex02-24-step-4 .paragraph numbered="true"}
➃ 実装　［ボールペンを選択］に `onClick` を追加し、クリック時に `showSelection` に「ボールペン」を渡してください。
:::

::: {#ex02-24-step-5 .paragraph numbered="true"}
➄ 実装　［選択を解除］に `onClick` を追加し、`clearSelection` を指定してください。
:::

::: {#ex02-24-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-24-check-table .table}
| 操作 | 選択中の商品 |
| --- | --- |
| ［ノートを選択］ | ノート |
| ［ボールペンを選択］ | ボールペン |
| ［選択を解除］ | 未選択 |
:::

::::

:::: {#page-7 .source-page}

::: {#ex02-25-title .heading}
[演習 2.5. 商品の在庫表示を実装する]{.s001}
:::

::: {#ex02-25-sample-title .heading level="minor"}
サンプル
:::

::: {#ex02-25-sample .paragraph}
`ch02-basic/src/components/Sample2_5.tsx` が対象です。2.5で［1個購入］を2回押し、在庫が2、1、0と変わるときの案内とボタンの状態を確認してください。条件式で表示や属性を決める箇所を読み取ります。
:::

::: {#ex02-25-task-title .heading level="minor"}
穴埋め問題
:::

::: {#ex02-25-task .paragraph}
`ch02-basic-q/src/components/Q2_5.tsx` を開いてください。
:::

::: {#ex02-25-step-1 .paragraph numbered="true"}
➀ 確認　在庫数 `stock` がstateで管理され、初期値が2であることを確認してください。
:::

::: {#ex02-25-step-2 .paragraph numbered="true"}
➁ 実装　`purchaseOne` を修正し、在庫が0より大きい場合だけ `if` 文で1個減らしてください。
:::

::: {#ex02-25-step-3 .paragraph numbered="true"}
➂ 実装　三項演算子で在庫状況を「在庫あり」か「在庫切れ」、購入可否を「購入できます」か「購入できません」に切り替えてください。購入可否のクラスも在庫に応じて `text-success fw-bold` か `text-danger fw-bold` に切り替えてください。
:::

::: {#ex02-25-step-4 .paragraph numbered="true"}
➃ 実装　`&&` を使い、在庫が1個のときだけ「残り1個です」を表示してください。`<p>` のクラスは `alert alert-warning` とします。
:::

::: {#ex02-25-step-5 .paragraph numbered="true"}
➄ 実装　［1個購入］に `disabled` を追加し、在庫が0個のときだけ無効にしてください。
:::

::: {#ex02-25-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-25-check-table .table}
| 操作 | 期待する結果 |
| --- | --- |
| 初期表示 | 在庫2個。「在庫あり」「購入できます」と表示される |
| 1個購入 | 在庫1個。黄色の背景で「残り1個です」と表示される |
| さらに1個購入 | 在庫0個。「在庫切れ」「購入できません」と表示され、購入ボタンが無効になる |
:::

::::

:::: {#page-8 .source-page}

::: {#ex02-26-title .heading}
[演習 2.6. 商品一覧を表示する]{.s001}
:::

::: {#ex02-26-sample-title .heading level="minor"}
サンプル
:::

::: {#ex02-26-sample .paragraph}
`ch02-basic/src/components/Sample2_6.tsx` が対象です。2.6を開き、商品番号101〜103の3件を確認してください。`map()` が1商品につき1行を作り、`key` に商品番号を使う箇所を探します。
:::

::: {#ex02-26-task-title .heading level="minor"}
穴埋め問題
:::

::: {#ex02-26-task .paragraph}
`ch02-basic-q/src/components/Q2_6.tsx` を開いてください。
:::

::: {#ex02-26-step-1 .paragraph numbered="true"}
➀ 確認　`products` 配列に4件の商品データがあることを確認してください。
:::

::: {#ex02-26-step-2 .paragraph numbered="true"}
➁ 確認　表の見出しが「商品番号」「商品名」「単価」であることを確認してください。
:::

::: {#ex02-26-step-3 .paragraph numbered="true"}
➂ 実装　`products` を `map()` で繰り返し、1件につき `<tr>` を1行作ってください。1件分の変数名は `product` とします。
:::

::: {#ex02-26-step-4 .paragraph numbered="true"}
➃ 実装　その `<tr>` の `key` に `product.id` を指定してください。
:::

::: {#ex02-26-step-5 .paragraph numbered="true"}
➄ 実装　各セルの「未設定」を、商品番号、商品名、単価の値に置き換えてください。
:::

::: {#ex02-26-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-26-check .paragraph}
商品一覧に、次の4件が表示されることを確認してください。
:::

::: {#ex02-26-check-table .table}
| 商品番号 | 商品名 | 単価 |
| --- | --- | --- |
| 201 | ファイル | 600円 |
| 202 | クリップ | 180円 |
| 203 | 付箋 | 240円 |
| 204 | 封筒 | 100円 |
:::

::::

:::: {#page-9 .source-page}

::: {#ex02-27-title .heading}
[演習 2.7. 商品情報の入力フォームを作成する]{.s001}
:::

::: {#ex02-27-sample-title .heading level="minor"}
サンプル
:::

::: {#ex02-27-sample .paragraph}
`ch02-basic/src/components/Sample2_7.tsx` が対象です。2.7で「リングノート」と入力し、カテゴリを「事務用品」に変え、［販売中］にチェックを付けてください。確認欄が入力と連動し、［入力をクリア］で初期値に戻ることを確かめます。
:::

::: {#ex02-27-task-title .heading level="minor"}
穴埋め問題
:::

::: {#ex02-27-task .paragraph}
`ch02-basic-q/src/components/Q2_7.tsx` を開いてください。
:::

::: {#ex02-27-step-1 .paragraph numbered="true"}
➀ 確認　商品名、カテゴリ、販売状態のstateと、それぞれの更新用関数を確認してください。
:::

::: {#ex02-27-step-2 .paragraph numbered="true"}
➁ 実装　商品名の `input` に `value` と `onChange` を追加し、入力値と `productName` を連動させてください。
:::

::: {#ex02-27-step-3 .paragraph numbered="true"}
➂ 実装　カテゴリの `select` に `value` と `onChange` を追加し、選択値と `category` を連動させてください。
:::

::: {#ex02-27-step-4 .paragraph numbered="true"}
➃ 実装　販売中の `input` に `checked` と `onChange` を追加し、チェックの有無と `isAvailable` を連動させてください。
:::

::: {#ex02-27-step-5 .paragraph numbered="true"}
➄ 確認　［入力をクリア］が `clearInputs` を呼び、3つのstateを初期値に戻すことを確認してください。
:::

::: {#ex02-27-step-6 .paragraph numbered="true"}
➅ 実装　確認欄に商品名、カテゴリ、販売状態を表示してください。商品名が空なら「未入力」、販売状態は三項演算子で「販売中」か「販売停止」とします。
:::

::: {#ex02-27-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-27-check-table .table}
| 操作 | 期待する結果 |
| --- | --- |
| 「リングノート」を入力し、「事務用品」を選び、［販売中］をチェック | 確認欄に「リングノート」「事務用品」「販売中」と表示される |
| ［販売中］のチェックを外す | 確認欄の販売状態が「販売停止」に変わる |
| ［入力をクリア］ | 入力欄は空、カテゴリは文房具、チェックなし。確認欄は「未入力」「文房具」「販売停止」 |
:::

::::
