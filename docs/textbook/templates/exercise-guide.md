<!--
このひな形を docs/textbook/chapters/ex02/chapter.md にコピーして使います。
章番号、演習番号、ブロックIDは第2章の例です。テキストの章・節に合わせ、【 】の項目を記入してください。
演習を増やすときは、page-3 のブロックを複製します。ページIDとブロックIDは章内で重複させず、予想所要時間と前付の目次も更新してください。
原稿の記法、図版の制作方法、出力の確認は exercise-guide-rules.md を参照してください。

問題版 exN-question と解答版 exN-sample は独立したプロジェクトとし、両方をワークスペースに登録します。受講者向け原稿には、問題版のインストール先と起動対象を明示します。
修正対象ファイルと参考サンプルは、それぞれ .exercise-target と .exercise-sample に記載します。修正対象は問題版、参考サンプルはメインテキストの講義用ファイルです。パスはリポジトリのルートからの相対パスを使い、複数ある場合は1件ずつ独立行に記載してください。環境構築などで該当するファイルがないブロックは省略します。
作業手順には対象の関数・属性と、確認・実装する内容を記入してください。問題版と解答版の両方に原稿と同じ番号・見出し・指示文を記載し、解答版に日本語の解説コメントを加えます。REST APIの演習では、画面操作から通信、APIの処理、応答後の画面表示までを処理順に追います。
各節までの学習範囲を調べ、本編の確認演習より一段階だけ難しい実装課題を設定します。既習の構文は意味のある処理単位で実装させます。未学習の処理が必要な場合は提供し、使うデータと役割を本文で示します。共通の起動処理や装飾を番号付きの課題に数えません。
REST APIを使うときは、準備に起動中のAPIの停止、演習用APIのフォルダーと起動コマンドを記入してください。APIを切り替える演習では、その演習の冒頭に記入します。
動作確認では、必要な初期データ、URLやメニュー、具体的な入力値・操作と結果を記入してください。動作確認の図は、自作HTML/CSSで再現したBefore／After図を assets/ に置きます。操作で状態が変わる場合は、完成後の初期画面と、ボタンを押すなどの各操作直後の画面を順に示してください。画像の代替テキストはPDFのキャプションになります。
ヒントが必要ならテキストの参照節を示します。

試し組みには、同じフォルダーに次の source.json を置きます。
{"title":"第2章 【章のテーマ】","chapter":2,"kind":"exercise","first_page":1,"last_page":3,"cover_mode":"classic"}
リポジトリのルートから .\.venv\Scripts\python.exe tools/textbook/build.py --chapter ex02 --mode flow を実行します。
演習を増やした場合は last_page を原稿のページに合わせてください。
-->

:::: {#page-1 .source-page}

::: {#ex02-chapter-number .paragraph}
2
:::

::: {#ex02-chapter-title .heading}
第2章 【章のテーマ】
:::

::: {#ex02-goals-title .heading}
演習の目標
:::

::: {#ex02-goal .paragraph}
◼ 【この章の演習を終えるとできること】
:::

::::

:::: {#page-2 .source-page}

::: {#ex02-overview-title .heading}
[演習の概要]{.s001}
:::

::: {#ex02-overview .paragraph}
第2章で学んだ【技術や構文】を使い、【この章で完成させる画面や機能】を実装します。
:::

::: {#ex02-time-title .heading}
[予想所要時間]{.s001}
:::

::: {#ex02-23-time .paragraph}
演習 2.3 【分数】分
:::

::: {#ex02-setup-title .heading}
[使用するプロジェクトと準備]{.s001}
:::

::: {#ex02-setup-folder .paragraph}
研修開始時に登録したワークスペースで `【exN-question】` を右クリックし、［統合ターミナルで開く］を選択してください。
:::

::: {#ex02-setup-install .paragraph}
初回は、`package.json` がある `【exN-question】` で `npm install` を実行してください。
:::

::: {#ex02-setup-start .paragraph}
［Npm スクリプト］で `【exN-question】` の `dev` の［▷］をクリックしてください。ターミナルの `Local` のURLをブラウザーで開いてください。
:::

::::

:::: {#page-3 .source-page}

::: {#ex02-23-title .heading}
[演習 2.3. 【演習名】]{.s001}
:::

::: {#ex02-23-task .paragraph}
テキスト【節番号】で学んだ【技術や構文】を使い、【今回の演習で完成させる画面や機能】を実装します。【用意されている画面や処理】は実装済みです。
:::

::: {#ex02-23-target .exercise-target}
**修正対象ファイル**

`ex2-question/【修正するファイルのパス】`
:::

::: {#ex02-23-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト【該当節】

`ch02-basic/【講義用ファイルのパス】`

【サンプルで確認する画面の動作やソースコードの処理】を確認してください。
:::

::: {#ex02-23-steps-title .heading level="minor"}
作業手順
:::

::: {#ex02-23-step-a .paragraph keep-lines="true"}
**a. 【定義するデータまたは関数】**<br>
【名前・型・初期値または引数】を使用し、【この機能に必要なデータまたは関数】を定義してください。
:::

::: {#ex02-23-step-b .paragraph keep-lines="true"}
**b. 【実装する処理】**<br>
`【関数や属性】` に【使う値と追加・変更する処理】を記述してください。
:::

::: {#ex02-23-save .paragraph}
編集したファイルを保存してください。
:::

::: {#ex02-23-check-title .heading level="minor"}
動作確認
:::

::: {#ex02-23-check-route .paragraph}
ブラウザーでメニュー［【メニュー項目】］を選択し、【確認する画面】を開いてください。
:::

![【修正前と修正後に比較する表示や操作結果】](assets/ex02-23-comparison.png){#ex02-23-comparison}

::: {#ex02-23-check-detail .paragraph}
【具体的な入力値と操作】に対して、【確認する表示・応答・保存結果】になることを確認してください。
:::

::::
