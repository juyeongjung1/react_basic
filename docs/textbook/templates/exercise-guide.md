<!--
このひな形を docs/textbook/chapters/ex02/chapter.md にコピーして使います。
章番号、演習番号、ブロックIDは第2章の例です。テキストの章・節に合わせ、【 】の項目を記入してください。
演習を増やすときは、page-3 のブロックを複製します。ページIDとブロックIDは章内で重複させず、予想所要時間と前付の目次も更新してください。

作業手順には、対象プロジェクト、プロジェクトからの相対パス、コメント番号、対象の関数・属性、確認・実装する内容を記入してください。
手順の番号と順序は配布コードに合わせます。REST APIの演習では、画面操作から通信、APIの処理、応答後の画面表示までを処理順に追います。
REST APIを使うときは、準備に起動中のAPIの停止、演習用APIのフォルダーと起動コマンドを記入してください。APIを切り替える演習では、その演習の冒頭に記入します。
動作確認では、必要な初期データ、URLやメニュー、具体的な入力値・操作と結果を記入してください。
ヒントが必要ならテキストの参照節を示します。完成画面を掲載する場合は、作業手順の前に次の記法で図を挿入します。
![【確認する表示や操作】](assets/【図版ファイル】){#ex02-23-result}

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
VS Codeで `【演習用プロジェクト】` フォルダーを開いてください。
:::

::: {#ex02-setup-install .paragraph}
初回は、そのフォルダーで `npm install` を実行してください。
:::

::: {#ex02-setup-start .paragraph}
同じフォルダーで `npm run dev` を実行してください。ターミナルに表示された `Local` のURLをブラウザーで開いてください。
:::

::::

:::: {#page-3 .source-page}

::: {#ex02-23-title .heading}
[演習 2.3. 【演習名】]{.s001}
:::

::: {#ex02-23-task .paragraph}
テキスト【節番号】で学んだ【技術や構文】を使い、【今回の演習で完成させる画面や機能】を実装します。【用意されている画面や処理】は実装済みです。
:::

::: {#ex02-23-steps-title .heading level="minor"}
作業手順
:::

::: {#ex02-23-step-01 .paragraph numbered="true"}
➀ `【プロジェクト名】` の `【対象ファイル】` を開いてください。コメント「➀ 確認」に沿って、`【関数や属性】` の【既存の処理】を確認してください。
:::

::: {#ex02-23-step-02 .paragraph numbered="true"}
➁ `【プロジェクト名】` の `【対象ファイル】` で、コメント「➁ 実装」を探してください。`【関数や属性】` に【使う値と追加・変更する処理】を記述してください。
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

::: {#ex02-23-check-table .table}
| 操作 | 期待する結果 |
| --- | --- |
| 画面を開く | 【初期表示】 |
| 【入力値や操作】 | 【操作後の画面・応答・保存結果】 |
:::

::::
