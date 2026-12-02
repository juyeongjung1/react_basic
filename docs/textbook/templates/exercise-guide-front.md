<!--
このひな形を docs/textbook/chapters/ex-front/chapter.md にコピーし、【 】の項目を記入してください。
目次の target には章フォルダー名、各演習には「章フォルダー名:見出しのブロックID」を指定します。
章や演習を追加するときは、目次の項目を足し、ブロックIDを重複させないでください。

試し組みには、同じフォルダーに次の source.json を置きます。
{"title":"React 開発入門 演習ガイド","chapter":"ex-front","first_page":1,"last_page":3,"cover_mode":"course","no_running_header_pages":[2,3],"no_footer_pages":[2]}
リポジトリのルートから .\.venv\Scripts\python.exe tools/textbook/build.py --chapter ex-front --mode flow を実行します。
目次を増やした場合は、設定を原稿のページに合わせてください。

目次のページ番号とリンクは合冊時に付きます。合冊する場合は、docs/textbook/collections.json の exercise に章順を設定します。
"exercise": {"title":"React 開発入門 演習ガイド","parts":["ex-front","ex02"],"print_layout":{"chapter_start":"odd"}}
リポジトリのルートから .\.venv\Scripts\python.exe tools/textbook/build_all.py --collection exercise --mode flow を実行します。
-->

:::: {#page-1 .source-page}

::: {#ex-front-cover-title .heading}
React 開発入門 演習ガイド
:::

::: {#ex-front-cover-number .paragraph}
【教材番号】
:::

::: {#ex-front-cover-subtitle .paragraph}
～SPA開発実践(TypeScript対応)～
:::

::::

:::: {#page-2 .source-page}

::: {#ex-front-trademarks .trademarks}
商標

• アマゾン ウェブ サービス、AWS および Amazon Web Services ロゴは、米国その他の諸国における、Amazon.com, Inc. またはその関連会社の商標です。

• Cisco、Cisco Systems、Cisco Systems ロゴは、Cisco Systems, Inc. および関連会社の米国ならびに他の国における商標もしくは登録商標です。

• Intel、インテルは、米国およびその他の国における Intel Corporation の商標です。

• ITIL®は AXELOS Limited の登録商標であり、AXELOS Limited の許可のもとに使用されています。すべての権利は留保されています。

• Microsoft、Windows は、米国 Microsoft Corporation の、米国およびその他の国における登録商標または商標です。

• Oracle と Java は、Oracle Corporation およびその子会社、関連会社の米国およびその他の国における登録商標です。

• PMI、PMP、PMBOK は、プロジェクトマネジメント協会（Project Management Institute, Inc.）の登録商標です。

• VMware、VMware ロゴは、VMware, Inc. の米国および各国での商標または登録商標です。

• BOOT CAMP、NEW TRAIN、MIX TRAIN、TRAINOCAMP は、トレノケート株式会社の登録商標です。

その他の会社名、製品名およびサービス名は、それぞれ各社の商標または登録商標です。
:::

::::

:::: {#page-3 .source-page}

::: {#ex-front-contents .contents-heading}
目次
:::

::: {#ex-front-contents-ex02 .contents-entry target="ex02"}
第2章 【章のテーマ】
:::

::: {#ex-front-contents-ex02-23 .contents-entry target="ex02:ex02-23-title"}
演習 2.3. 【演習名】
:::

::::
