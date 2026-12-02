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
教材の注文と受け取りを題材に、各節のサンプルで操作とコードを確認します。穴埋め問題では、表示や入力を処理する式と属性を実装します。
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
演習ガイド用の完成サンプルは `ex02/sample`、穴埋め問題は `ex02/question` にあります。各フォルダーの `package.json` がある場所で、別々のターミナルから次のコマンドを実行してください。
:::

::: {#ex02-setup-commands .code}
```powershell
npm install
npm run dev
```
:::

::: {#ex02-setup-urls .paragraph}
`npm install` は各フォルダーの初回だけ実行します。それぞれのターミナルに表示された `Local` のURLを開き、画面上部で「演習ガイド 第2章の完成サンプル」または「演習ガイド 第2章の穴埋め問題」を確認してください。
:::

::: {#ex02-workflow-title .heading level="minor"}
進め方
:::

::: {#ex02-workflow .paragraph}
メニューから対象の演習を選びます。「確認」ではコメントの位置にあるコードを読み、「実装」では同じ記号のコメントに沿ってコードを書いてください。保存後、動作確認の表に沿って操作します。
:::

::::

:::: {#page-3 .source-page}

::: {#ex02-21-title .heading}
[演習 2.1. 受取窓口の見出しと案内を表示する]{.s001}
:::

::: {#ex02-21-sample-title .heading level="minor"}
サンプル
:::

::: {#ex02-21-sample .paragraph}
`ex02/sample/src/components/Sample2_1.tsx` が対象です。見出しに「教材売店」、案内に「授業の教材を販売しています。」と表示されます。どの変数がどの要素に対応するかを確認してください。
:::

::: {#ex02-21-task-title .heading level="minor"}
穴埋め問題
:::

::: {#ex02-21-task .paragraph}
`ex02/question/src/components/Q2_1.tsx` を開いてください。
:::

::: {#ex02-21-step-1 .paragraph numbered="true"}
➀ 確認　関数コンポーネントの宣言と、JSXを返す `return` の位置を確認してください。
:::

::: {#ex02-21-step-2 .paragraph numbered="true"}
➁ 実装　見出しの「未設定」を、`shopTitle` の値を表示するJSXの式に置き換えてください。
:::

::: {#ex02-21-step-3 .paragraph numbered="true"}
➂ 実装　案内文の「未設定」を、`pickupGuide` の値を表示するJSXの式に置き換えてください。
:::

::: {#ex02-21-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-21-check-table .table}
| 確認する場所 | 期待する結果 |
| --- | --- |
| 見出し | 教材受取窓口 |
| 案内文 | 受け取りには受講票が必要です。 |
:::

::::

:::: {#page-4 .source-page}

::: {#ex02-22-title .heading}
[演習 2.2. 教材画像と注文金額を表示する]{.s001}
:::

::: {#ex02-22-sample-title .heading level="minor"}
サンプル
:::

::: {#ex02-22-sample .paragraph}
`ex02/sample/src/components/Sample2_2.tsx` が対象です。実習ノートの画像と、小計が560円（280円×2冊）になることを確認してください。オブジェクトの値が画像の属性や本文に使われています。
:::

::: {#ex02-22-task-title .heading level="minor"}
穴埋め問題
:::

::: {#ex02-22-task .paragraph}
`ex02/question/src/components/Q2_2.tsx` を開いてください。
:::

::: {#ex02-22-step-1 .paragraph numbered="true"}
➀ 実装　画像に `src` と `alt` を追加し、`material` の `imagePath` と `name` を順に指定してください。
:::

::: {#ex02-22-step-2 .paragraph numbered="true"}
➁ 実装　教材名、単価、注文数の「未設定」を、`material` の `name` と `price`、変数 `quantity` の値に置き換えてください。
:::

::: {#ex02-22-step-3 .paragraph numbered="true"}
➂ 実装　小計の「未設定」を、単価と注文数を掛けた結果に置き換えてください。
:::

::: {#ex02-22-step-4 .paragraph numbered="true"}
➃ 実装　小計の `<p>` に `className` を追加し、`amountClass` の値を指定してください。
:::

::: {#ex02-22-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-22-check-table .table}
| 確認する場所 | 期待する結果 |
| --- | --- |
| 画像 | ノートの画像が表示され、`alt` は「方眼ノート」になる |
| 教材情報 | 方眼ノート、単価320円、注文数4冊 |
| 小計 | 1280円が青色の太字で表示される |
:::

::::

:::: {#page-5 .source-page}

::: {#ex02-23-title .heading}
[演習 2.3. 注文数を2冊ずつ増やす]{.s001}
:::

::: {#ex02-23-sample-title .heading level="minor"}
サンプル
:::

::: {#ex02-23-sample .paragraph}
`ex02/sample/src/components/Sample2_3.tsx` が対象です。［1冊追加］を押し、注文数が1冊ずつ増えることを確かめてください。`addBooks` がstateを更新すると、小計も変わります。
:::

::: {#ex02-23-task-title .heading level="minor"}
穴埋め問題
:::

::: {#ex02-23-task .paragraph}
`ex02/question/src/components/Q2_3.tsx` を開いてください。
:::

::: {#ex02-23-step-1 .paragraph numbered="true"}
➀ 確認　`useState` を `react` からインポートしていることを確認してください。
:::

::: {#ex02-23-step-2 .paragraph numbered="true"}
➁ 実装　仮の宣言を `useState` に置き換えてください。初期値を2、state名を `bookCount`、更新用関数名を `setBookCount` とします。
:::

::: {#ex02-23-step-3 .paragraph numbered="true"}
➂ 実装　`addBooks` 内で `setBookCount` を呼び、注文数を2冊増やしてください。
:::

::: {#ex02-23-step-4 .paragraph numbered="true"}
➃ 実装　注文数欄に `bookCount` を、小計欄に1冊の単価と注文数を掛けた結果を表示してください。
:::

::: {#ex02-23-step-5 .paragraph numbered="true"}
➄ 確認　［2冊追加］の `onClick` に `addBooks` が指定されていることを確認してください。
:::

::: {#ex02-23-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-23-check-table .table}
| 操作 | 期待する結果 |
| --- | --- |
| 初期表示 | 注文数2冊、小計360円 |
| ［2冊追加］を1回押す | 注文数4冊、小計720円 |
| もう1回押す | 注文数6冊、小計1080円 |
:::

::::

:::: {#page-6 .source-page}

::: {#ex02-24-title .heading}
[演習 2.4. 受取方法を選ぶ]{.s001}
:::

::: {#ex02-24-sample-title .heading level="minor"}
サンプル
:::

::: {#ex02-24-sample .paragraph}
`ex02/sample/src/components/Sample2_4.tsx` が対象です。［窓口で受け取る］と［ロッカーで受け取る］を押してください。選択時に引数を渡す方法と、解除時に引数なしで関数を呼ぶ方法を確認します。
:::

::: {#ex02-24-task-title .heading level="minor"}
穴埋め問題
:::

::: {#ex02-24-task .paragraph}
`ex02/question/src/components/Q2_4.tsx` を開いてください。
:::

::: {#ex02-24-step-1 .paragraph numbered="true"}
➀ 確認　`choosePickup` が引数の値で `pickup` を更新することを確認してください。
:::

::: {#ex02-24-step-2 .paragraph numbered="true"}
➁ 確認　`clearPickup` が受取方法を「未選択」に戻すことを確認してください。
:::

::: {#ex02-24-step-3 .paragraph numbered="true"}
➂ 実装　［売店で受け取る］に `onClick` を追加し、クリック時に `choosePickup` に「売店受取」を渡してください。
:::

::: {#ex02-24-step-4 .paragraph numbered="true"}
➃ 実装　［教室へ届ける］に `onClick` を追加し、クリック時に `choosePickup` に「教室配送」を渡してください。
:::

::: {#ex02-24-step-5 .paragraph numbered="true"}
➄ 実装　［選択を解除］に `onClick` を追加し、`clearPickup` を指定してください。
:::

::: {#ex02-24-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-24-check-table .table}
| 操作 | 受取方法の表示 |
| --- | --- |
| ［売店で受け取る］ | 売店受取 |
| ［教室へ届ける］ | 教室配送 |
| ［選択を解除］ | 未選択 |
:::

::::

:::: {#page-7 .source-page}

::: {#ex02-25-title .heading}
[演習 2.5. 申込枠の残数に応じて表示を変える]{.s001}
:::

::: {#ex02-25-sample-title .heading level="minor"}
サンプル
:::

::: {#ex02-25-sample .paragraph}
`ex02/sample/src/components/Sample2_5.tsx` が対象です。［1枠申し込む］を2回押してください。残数が2、1、0と変わるときのメッセージとボタンの状態を確かめます。
:::

::: {#ex02-25-task-title .heading level="minor"}
穴埋め問題
:::

::: {#ex02-25-task .paragraph}
`ex02/question/src/components/Q2_5.tsx` を開いてください。
:::

::: {#ex02-25-step-1 .paragraph numbered="true"}
➀ 確認　残数 `remaining` の初期値が3であることを確認してください。
:::

::: {#ex02-25-step-2 .paragraph numbered="true"}
➁ 実装　`reserveSlot` 内で `if` 文を使い、残数が0より多い場合だけ1枠減らしてください。
:::

::: {#ex02-25-step-3 .paragraph numbered="true"}
➂ 実装　三項演算子で「受付中」か「受付終了」と表示してください。案内文も「申し込めます」か「申し込めません」に切り替え、クラスを `text-success fw-bold` か `text-danger fw-bold` にしてください。
:::

::: {#ex02-25-step-4 .paragraph numbered="true"}
➃ 実装　`&&` を使い、残数が1枠のときだけ「残り1枠です」と表示してください。`<p>` のクラスは `alert alert-warning` とします。
:::

::: {#ex02-25-step-5 .paragraph numbered="true"}
➄ 実装　［1枠申し込む］に `disabled` を追加し、残数が0枠のときだけ無効にしてください。
:::

::: {#ex02-25-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-25-check-table .table}
| 操作 | 期待する結果 |
| --- | --- |
| 初期表示 | 残数3枠。「受付中」「申し込めます」が表示される |
| 1回目の申込 | 残数2枠。受付を続けられる |
| 2回目の申込 | 残数1枠。「残り1枠です」が黄色の背景で表示される |
| 3回目の申込 | 残数0枠。「受付終了」「申し込めません」が表示され、ボタンは無効になる |
:::

::::

:::: {#page-8 .source-page}

::: {#ex02-26-title .heading}
[演習 2.6. 教材の在庫一覧を表示する]{.s001}
:::

::: {#ex02-26-sample-title .heading level="minor"}
サンプル
:::

::: {#ex02-26-sample .paragraph}
`ex02/sample/src/components/Sample2_6.tsx` が対象です。教材番号301〜303の3行を確認してください。1件のデータから1行を作る `map()` と、行を識別する `key` の位置を確認します。
:::

::: {#ex02-26-task-title .heading level="minor"}
穴埋め問題
:::

::: {#ex02-26-task .paragraph}
`ex02/question/src/components/Q2_6.tsx` を開いてください。
:::

::: {#ex02-26-step-1 .paragraph numbered="true"}
➀ 確認　`materials` 配列に4件の教材データがあることを確認してください。
:::

::: {#ex02-26-step-2 .paragraph numbered="true"}
➁ 確認　表の見出しが「教材番号」「教材名」「在庫数」の順であることを確認してください。
:::

::: {#ex02-26-step-3 .paragraph numbered="true"}
➂ 実装　`materials` を `map()` で繰り返し、1件につき `<tr>` を1行作ってください。1件分の変数名は `material` とします。
:::

::: {#ex02-26-step-4 .paragraph numbered="true"}
➃ 実装　その `<tr>` の `key` に `material.id` を指定してください。
:::

::: {#ex02-26-step-5 .paragraph numbered="true"}
➄ 実装　各セルの「未設定」を、`material` の `id`、`name`、`stock` の値に置き換えてください。
:::

::: {#ex02-26-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-26-check .paragraph}
在庫一覧に次の4件が表示されることを確認してください。
:::

::: {#ex02-26-check-table .table}
| 教材番号 | 教材名 | 在庫数 |
| --- | --- | --- |
| 401 | 方眼ノート | 8点 |
| 402 | レポート用紙 | 12点 |
| 403 | クリアファイル | 5点 |
| 404 | インデックス | 3点 |
:::

::::

:::: {#page-9 .source-page}

::: {#ex02-27-title .heading}
[演習 2.7. 教材の受取申込フォームを作る]{.s001}
:::

::: {#ex02-27-sample-title .heading level="minor"}
サンプル
:::

::: {#ex02-27-sample .paragraph}
`ex02/sample/src/components/Sample2_7.tsx` が対象です。申込者名を入力し、ロッカー受取を選び、領収書のチェックを付けてください。確認欄が変わり、［入力をクリア］で初期値に戻ることを確かめます。
:::

::: {#ex02-27-task-title .heading level="minor"}
穴埋め問題
:::

::: {#ex02-27-task .paragraph}
`ex02/question/src/components/Q2_7.tsx` を開いてください。
:::

::: {#ex02-27-step-1 .paragraph numbered="true"}
➀ 確認　申込者名、受取方法、領収書の要否に対応する3つのstateと、それぞれの更新用関数を確認してください。
:::

::: {#ex02-27-step-2 .paragraph numbered="true"}
➁ 実装　申込者名の `input` に `value` と `onChange` を追加し、入力値と `applicant` を連動させてください。
:::

::: {#ex02-27-step-3 .paragraph numbered="true"}
➂ 実装　受取方法の `select` に `value` と `onChange` を追加し、選択値と `pickup` を連動させてください。
:::

::: {#ex02-27-step-4 .paragraph numbered="true"}
➃ 実装　領収書の `input` に `checked` と `onChange` を追加し、チェックの有無と `needsReceipt` を連動させてください。
:::

::: {#ex02-27-step-5 .paragraph numbered="true"}
➄ 確認　［入力をクリア］が `clearForm` を呼び、3つのstateを初期値に戻すことを確認してください。
:::

::: {#ex02-27-step-6 .paragraph numbered="true"}
➅ 実装　確認欄に申込者名、受取方法、領収書の要否を表示してください。申込者名が空なら「未入力」、領収書は三項演算子で「必要」か「不要」とします。
:::

::: {#ex02-27-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-27-check-table .table}
| 操作 | 期待する結果 |
| --- | --- |
| 「田中」と入力し、「教室配送」を選び、［領収書が必要］にチェックを付ける | 確認欄に「田中」「教室配送」「必要」と表示される |
| チェックを外す | 領収書の表示が「不要」に変わる |
| ［入力をクリア］ | 入力欄は空、売店受取、チェックなし。確認欄は「未入力」「売店受取」「不要」 |
:::

::::
