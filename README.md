# 教材のMarkdown・PDF組版

『Spring Boot入門』で使用したトレノケート教材の書式を、React教材にも適用するための組版一式です。移植元はSpring Boot教材の `587a857` です。

最初に [見本のMarkdown](docs/textbook/chapters/sample/chapter.md) を生成してください。章扉、本文と小見出し、JSX・TSX、コードの読み方、表、スライドの上下配置、図番号を4ページで確認できます。

## 正式教材PDFを Markdown から組版する

[表紙・前付の原稿](docs/textbook/chapters/front/chapter.md)、[第1章の原稿](docs/textbook/chapters/01/chapter.md)、[第2章の原稿](docs/textbook/chapters/02/chapter.md)、[第3章の原稿](docs/textbook/chapters/03/chapter.md)、[第4章の原稿](docs/textbook/chapters/04/chapter.md)、[第5章の原稿](docs/textbook/chapters/05/chapter.md)、[第6章の原稿](docs/textbook/chapters/06/chapter.md) を合冊します。下記の「見本を生成する」と同じ環境を用意し、次のコマンドで `output/pdf/textbook/textbook/flow.pdf` を生成します。

```powershell
.\.venv\Scripts\python.exe tools/textbook/build_all.py --collection textbook --mode flow
```

表紙と前付の順序・体裁は『Vue.js 入門』講義テキスト（260901 Ver3）の1〜12ページを参照しています。目次は前付原稿の3ページに記述します。各項目の参照先をブロックIDで指定すると、合冊時にページ番号とPDF内リンクが反映されます。9ページのコースの位置付けは、参照元の図形と同じ配置で SPA 開発入門までを示し、その下に Vue.js と React の講座を並べます。

各節の先頭に `.heading`、その直後に `.slide` を置きます。最初の段落がスライドのタイトルです。ロゴ、外枠、上下の罫線はトレノケートの共通書式に固定しています。`layout="diagram" art="assets/図版.png"` は3場面の図を配置します。続く3段落に図の左から順に項目名と説明を書き、`<br>` で区切ります。`layout="columns"` は段落を上から並べます。コースの目標・概要と章のまとめは、Vue 版に合わせて白地に文字と記号で組みます。

第1章だけを確認するときは、`.\.venv\Scripts\python.exe tools/textbook/build.py --chapter 01 --mode flow` で組版できます。

受講者は [第1章の配布サンプル](ch01-setup)、第2章の [完成サンプル](ch02-basic) と [確認演習の穴埋め版](ch02-basic-q) を使用します。各プロジェクトの `package.json` があるフォルダーで `npm install` を実行し、VS CodeのNPMスクリプトで `dev` を実行します。ターミナルから起動する場合は `npm run dev` を使います。

第2章は、どちらのプロジェクトでもブラウザーのメニューから2.1〜2.7を選択できます。確認演習では、テキストで指定された [穴埋めファイル](ch02-basic-q/src/components) を開き、「確認」の番号では指定されたコードを読み、「実装」の番号では該当箇所を編集します。

第3章では [完成サンプル](ch03-basic) と [確認演習の穴埋め版](ch03-basic-q) を使用します。それぞれのプロジェクトで依存ライブラリを導入して起動し、ブラウザーのメニューから3.1〜3.6を選択します。3.2ではアドレスバーから `/sample-3-2`、`/sample-3-2/products`、`/sample-3-2/guide` を直接開きます。3.3では `/sample-3-3`、`/sample-3-3/products`、`/sample-3-3/guide` を直接開いて共通レイアウトを確認します。3.4では `/sample-3-4` の共通メニューから各画面へ移動します。

第4章では [練習用REST API](ch04-api)、[完成サンプル](ch04-basic)、[確認演習の穴埋め版](ch04-basic-q) を使用します。最初に `ch04-api` で `npm install` と `npm start` を実行します。APIを起動したまま、別のターミナルで使うReactプロジェクトを開き、`npm install` と `npm run dev` を実行してください。

第5章ではNode.js 24系を使用します。講義用の [ch05-api](ch05-api) と演習用の [ch05-api-q](ch05-api-q) には、それぞれ商品6件を登録した `db/products.db` が同梱されています。VS CodeのSQLite3 Editorで開くと内容を確認できます。各プロジェクトのフォルダーで、初回のみ `npm install` を実行します。

5.2の講義では [ch05-api](ch05-api) と [ch05-basic](ch05-basic)、確認演習では [ch05-api-q](ch05-api-q) と [ch05-basic-q](ch05-basic-q) を使用します。第4章のAPIを停止し、VS Codeのエクスプローラーで［Npm スクリプト］を開いてください。使用するAPIの `dev:5.2` の実行ボタンをクリックし、続いて対応するReactプロジェクトの `dev` を実行します。［5.2 全件検索機能の実装］の［商品一覧］を開いてください。講義と演習を切り替えるときは、実行中のAPIのターミナルで［ターミナルの強制終了］をクリックしてから次のAPIを起動します。

5.3のキーワード検索では、起動中のAPIを停止し、講義用は `ch05-api`、確認演習は `ch05-api-q` のNPMスクリプトから `dev:5.3` を起動します。対応するReactプロジェクト（`ch05-basic` または `ch05-basic-q`）で［5.3 キーワード検索機能の実装］の［商品一覧］を開いてください。

5.4の詳細検索では、起動中のAPIを停止し、講義用は `ch05-api`、確認演習は `ch05-api-q` のNPMスクリプトから `dev:5.4` を起動します。対応するReactプロジェクト（`ch05-basic` または `ch05-basic-q`）で［5.4 詳細検索機能の実装］の［商品一覧］を開き、商品の［詳細］をクリックしてください。

第6章の登録機能では、講義用に [ch06-api](ch06-api) と [ch06-basic](ch06-basic)、確認演習に [ch06-api-q](ch06-api-q) と [ch06-basic-q](ch06-basic-q) を使用します。Node.js 24系を使用し、各フォルダーで初回のみ `npm install` を実行してください。起動中のAPIを停止し、対象のAPIで `npm run dev:6.1`、対応するReactプロジェクトで `npm run dev` を実行します。APIはポート3000で1つずつ起動します。第6章の講義用・演習用には、商品101〜106の6件を収めた独立したDBがあり、登録した商品は使用中のプロジェクトのDBに保存されます。第5章のDBも独立しています。

6.2の更新機能では、起動中のAPIを停止し、講義用は `ch06-api`、確認演習は `ch06-api-q` で `npm run dev:6.2` を実行します。対応するReactプロジェクト（`ch06-basic` または `ch06-basic-q`）で［6.2 更新機能の実装］→［商品一覧］を開き、商品番号101の［詳細］→［編集］へ進みます。商品名を「大学ノート」に、単価を300に変更して［保存］を押し、詳細と一覧に変更が反映されることを確認してください。

6.3の削除機能では、起動中のAPIを停止し、講義用は `ch06-api`、確認演習は `ch06-api-q` で `npm run dev:6.3` を実行します。対応するReactプロジェクト（`ch06-basic` または `ch06-basic-q`）を `npm run dev` で起動し、［6.3 削除機能の実装］→［商品一覧］から、6.1で登録したリングノートの詳細を開いてください。［削除］で一度キャンセルし、もう一度［削除］を押して［OK］を選ぶと、一覧から対象商品が消えます。リングノートがない場合は、先に350円・ノート画像で登録し、採番された商品番号を確認してください。初期商品101〜106は削除しないでください。

本教材は全6章で、商品情報の登録・検索・更新・削除（CRUD）までを扱います。

2.5以降の確認演習も、2.4の `onClick` と同様に、その節で学ぶ属性や式を受講者が一式記述する難易度を基本とします。画面構成や学習対象外の処理は実装済みとし、編集箇所は直前の番号付きコメントで示します。「➀ 確認」「➁ 実装」のように区別し、使う値や操作を「～してください」の形で示します。配布時点で起動できる形にします。教材には、対象ファイルを開いて番号付きコメントに沿って進める手順と、動作確認の方法を記載します。

## 演習ガイド

研修開始時に `react-basic.code-workspace` を開きます。第1章の演習では、登録済みの空フォルダー `ex01` に `npm create vite@8.0.0 . -- --template react-ts` でひな形を作り、その直下でライブラリの導入、起動、表示の変更を行います。[第1章の原稿](docs/textbook/chapters/ex01/chapter.md)

第2章は社員管理システムの表示と入力を、第3章は社員カードと画面遷移を実装します。第4章は練習用REST APIから社員情報を取得し、一覧表示、画面表示時の自動取得、通信エラーからの再取得を実装します。第5章はSQLiteの社員データを全件検索し、氏名の一部で絞り込んだ後、社員詳細画面で内線番号を確認します。最終章の第6章は、社員の登録、異動に伴う情報の更新、削除を実装します。登録時に発行された社員番号を使って、操作のたびに同じ社員の情報を確認します。問題版はメインテキストの講義コードを参照し、原稿と同じ記号のコメントに沿って編集します。

演習ガイドは本編の確認演習より一段階だけ難しく設定します。各節までに学習した構文を組み合わせ、定数の定義、関数の作成、イベントの設定などを受講者が一まとまりで実装します。未学習の処理は演習の成立に必要な場合だけ用意し、役割と使用するデータを示します。その節の学習目的に不要な処理は演習の構成から外します。第4章以降にもこの方針を適用します。

| 章 | 問題版 | 解答版 | 原稿 |
| --- | --- | --- | --- |
| 第2章 | [ex2-question](ex2-question/) | [ex2-sample](ex2-sample/) | [第2章](docs/textbook/chapters/ex02/chapter.md) |
| 第3章 | [ex3-question](ex3-question/) | [ex3-sample](ex3-sample/) | [第3章](docs/textbook/chapters/ex03/chapter.md) |
| 第4章 | [ex4-question](ex4-question/) | [ex4-sample](ex4-sample/) | [第4章](docs/textbook/chapters/ex04/chapter.md) |
| 第5章 | [ex5-api-question](ex5-api-question/)・[ex5-question](ex5-question/) | [ex5-api-sample](ex5-api-sample/)・[ex5-sample](ex5-sample/) | [第5章](docs/textbook/chapters/ex05/chapter.md) |
| 第6章 | [ex6-api-question](ex6-api-question/)・[ex6-question](ex6-question/) | [ex6-api-sample](ex6-api-sample/)・[ex6-sample](ex6-sample/) | [第6章](docs/textbook/chapters/ex06/chapter.md) |

初回は、起動するプロジェクトの `package.json` があるフォルダーで `npm install` を実行します。第1章はひな形を生成した `ex01` で実行します。Reactの開発サーバーは、VS Codeの［Npm スクリプト］で対象プロジェクトの `dev` の［▷］をクリックし、ターミナルの `Local` に表示されたURLを開きます。同じ起動処理をターミナルで行う場合は、同じフォルダーで `npm run dev` を実行します。

第4章では、起動中の講義用APIを停止し、[ex4-api](ex4-api/) の `package.json` があるフォルダーで初回に `npm install`、続けて `npm start` を実行します。nodemon が練習用REST APIをポート3001で起動し、`server.cjs` を保存すると自動で再起動します。[社員一覧のURL](http://127.0.0.1:3001/api/employees) をブラウザーで開き、4件の社員情報を確認します。

別のターミナルで `ex4-question` または `ex4-sample` を開き、各フォルダーで初回に `npm install` を実行し、対象の `dev` を起動します。演習画面は `Local` に表示されたURLから開きます。

### 第5章の起動と停止

1. Node.js 24系を使用します。問題版は `ex5-api-question` と `ex5-question`、解答版は `ex5-api-sample` と `ex5-sample` の組み合わせです。使用する2つのフォルダーをそれぞれ右クリックして［統合ターミナルで開く］を選び、初回のみ各フォルダーで `npm install` を実行します。
2. 第4章や講義用のAPIが起動していれば、対象のターミナルで［ターミナルの強制終了］をクリックします。第5章のAPIはすべてポート3001を使うため、演習や版を切り替えるときも先に前のAPIを停止します。
3. VS Codeの［Npm スクリプト］でAPI側の `package.json` を展開し、演習に対応する `dev:5.1`、`dev:5.2`、`dev:5.3`、`dev:5.4` のいずれか1つの［▷］をクリックします。起動できない場合は、API側のターミナルで `npm run dev:5.2` のように実行します。5.1の問題版は起動設定を有効にするまで起動メッセージが表示されません。
4. 演習5.2でReact側の `dev` の［▷］をクリックし、Viteの `Local` に表示されたURLを開きます。Reactは5.4まで起動したままにします。終了時はAPIとReactの両方のターミナルで［ターミナルの強制終了］をクリックします。

各APIには独立した `db/employees.db` があり、社員4名のデータが登録済みです。演習中に `db/employees.sql` を実行する必要はありません。

### 第6章の起動と停止

1. Node.js 24系を使用します。問題版は `ex6-api-question` と `ex6-question`、解答版は `ex6-api-sample` と `ex6-sample` を組み合わせます。初回は使用する2つのフォルダーをそれぞれVS Codeの［統合ターミナルで開く］で開き、各フォルダーで `npm install` を実行します。
2. 第5章や講義のAPIを停止します。［Npm スクリプト］でAPI側の `package.json` を展開し、演習6.1は `dev:6.1`、6.2は `dev:6.2`、6.3は `dev:6.3` の［▷］をクリックします。ポート3001を共用するため、演習を切り替えるときは先に前のAPIのターミナルで［ターミナルの強制終了］をクリックします。
3. React側の `dev` の［▷］をクリックし、別のターミナルに表示される `Local` のURLを開きます。Reactは起動したままメニューで演習を切り替えます。Viteは `/api` へのリクエストを `http://127.0.0.1:3001` に転送します。
4. ［▷］で起動できない場合は、API側で `npm run dev:6.1` など演習に対応するコマンドを、React側で `npm run dev` を実行します。終了時はAPIとReactの両方のターミナルで［ターミナルの強制終了］をクリックします。

各版の演習6.1〜6.3は同じ `db/employees.db` を使います。問題版と解答版、第5章のDBはそれぞれ独立しています。初期データは社員番号101〜104の4名です。`db/employees.sql` の実行や初期化は不要です。

登録後のメッセージに表示された社員番号を控え、更新・削除するのは自分で登録した社員だけにしてください。図の105は初回の例です。6.2や6.3から始める場合は、その演習の［社員登録］から対象を新規登録できます。

### 演習ガイドの合冊

前付と各章を合冊するには、次のコマンドを実行します。第1〜6章版のPDFは `output/pdf/textbook/exercise/chapter-01-06-exercise-guide.pdf` に出力されます。

```powershell
.\.venv\Scripts\python.exe tools/textbook/build_all.py --collection exercise --mode flow
```

### ひな形

ひな形を `chapter.md` にコピーし、冒頭のコメントに沿って教材番号や演習内容を記入します。

- 表紙、商標、目次を用意する。[前付のひな形](docs/textbook/templates/exercise-guide-front.md)
- 章扉、演習の目標、作業手順、動作確認を記入する。修正対象ファイルには `.exercise-target`、参考サンプルには `.exercise-sample` を使う。[章原稿のひな形](docs/textbook/templates/exercise-guide.md)・[演習ガイドの制作共通ルール](docs/textbook/templates/exercise-guide-rules.md)

### 配布用ZIPの作成

リポジトリのルートで次のコマンドを実行すると、コミット済みの教材、ワークスペース、問題版・解答版・練習用REST APIを `output/exercise/chapter-01-06-projects.zip` にまとめます。ZIPには空の `ex01` フォルダーと第5章・第6章の両版の社員DB・SQLファイルも収録します。ZIP内の `README.md` には[受講者用の案内](docs/textbook/exercise-readme.md)を使用します。

```powershell
.\.venv\Scripts\python.exe tools/textbook/package_exercises.py
```

### 動作確認図の再生成

HTMLの共通部品、CSS、各章の表示内容を `tools/textbook/exercise-figures/` に置いています。第4章以降は `ex03.cjs` を参照して、章ごとのファイルに図版IDをキーとするHTMLを用意します。比較部品に修正前後の画面を渡し、複数の状態を確認する演習では操作順も記載します。章原稿の「動作確認」で同じ図版IDとファイル名を参照し、代替テキストにキャプションを記述します。キャプションを独立して記述する場合は、図のすぐあとに図版IDへ `-caption` を付けた `.caption` ブロックを置きます。合冊する章は `docs/textbook/collections.json` に追加し、前付の目次から新しい演習の見出しを参照します。

Microsoft Edgeを使い、リポジトリのルートから以下を実行します。生成先は各章の `assets/`、確認用HTMLの出力先は `output/html/textbook/exercise-figures/` です。第6章の9図だけを再生成する場合は `node tools/textbook/exercise-figures/render.cjs ex06` を実行します。

```powershell
npm.cmd ci --prefix tools/textbook
node tools/textbook/exercise-figures/render.cjs
.\.venv\Scripts\python.exe tools/textbook/build_all.py --collection exercise --mode flow
```

章ごとのPDFは `output/pdf/textbook/chapter-ex01/chapter-flow.pdf` などに出力されます。装飾ブロックのHTMLプレビューは `output/html/textbook/ex01.html` などで確認できます。

## 1. 見本を生成する

WindowsでPython 3.12、Pandoc、Node.js 20以上、Microsoft Edgeを使います。Python 3.12、Pandoc 3.9.0.2、Node.js 24で確認しました。フォントはWindowsのMS P明朝、MS Pゴシック、メイリオなどを使います。

Python 3.12を `python` で起動できる状態で、リポジトリのルートから実行します。

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r tools/textbook/requirements.txt
npm.cmd ci --prefix tools/textbook

.\.venv\Scripts\python.exe tools/textbook/build.py --chapter sample --mode flow
```

生成した `output/pdf/textbook/chapter-sample/chapter-flow.pdf` を開きます。同じフォルダーの `checks.json` に文字照合・改ページ検査の結果、`output/html/textbook/sample.html` にコード・表・コード解説のプレビューが出ます。見本を編集して再生成する場合は同じコマンドを実行します。

## 2. React教材の原本を取り込む

1. Word原稿と、同じ原稿をWordから書き出したPDFを用意します。Word内の埋め込みスライドとPDF上の座標を対応させるため、同じ版を使います。
2. `docs/textbook/chapters/02` など、取り込み先として未使用のフォルダーを作ります。[章設定のひな形](docs/textbook/templates/source.json) を `source.json` として置き、`pdf` と `word` を実際のパスに、`first_page` と `last_page` を元PDFの物理ページに合わせます。章扉、奥付、前付など元位置で維持するページは `cover_mode` と `native_pages` で指定します。`cover_mode` は章扉を原本から再現する `native`、見本と同じ章扉を組む `classic`、章扉のない `none` が使えます。
3. 図版・表の候補を抽出し、原本を見て切り出し範囲を確認します。スライドと説明の境界、赤枠・吹き出しの端、スライド上の表と本文表の区別を特に確認します。`slide` に埋め込みファイル名がある図は、表示用SVGと編集用の埋め込みファイルが保存されます。
4. 確認済みの `source.json` から取り込みます。`chapter.md` が編集用原稿、`baseline.md` が取り込み時の原稿、`source-layout.json` と `assets/` が原本から取得した座標・書式・図版です。

```powershell
.\.venv\Scripts\python.exe tools/textbook/discover.py --chapter 02
# 図版・表の候補を原本と照合して source.json を確定する
.\.venv\Scripts\python.exe tools/textbook/import_source.py --chapter 02
.\.venv\Scripts\python.exe tools/textbook/build.py --chapter 02 --mode all
```

初回の `--mode all` で元位置再現版、原本と並べた比較版、自動組版版が作られます。文章を直した後は `--mode flow` で自動組版版を更新します。取り込みをやり直す場合は別の章フォルダーで試してください。`--force` は編集済み原稿を取り込み結果で上書きします。

## 3. Markdownで書式を指定する

見本と同じPandocの区切りを使います。各ページを `.source-page` と `page-数字` で示し、その中の段落・見出し・コード・表には一意のIDを付けます。

| 要素 | 指定と確認 |
| --- | --- |
| 本文・強調 | `.paragraph`。通常段落の一字下げは組版側で行います。部分強調は `**太字**`。出典から引き継いだ `.sNNN` は `source-layout.json` の書式を参照します。 |
| 見出し | `.heading`。操作のまとまりが1つの節では、操作名をそのまま見出しにします。元の章・節の開始位置と、次の段落との間隔を比較します。 |
| 小小見出し | `.heading level="minor"`。Wordと同じMS Pゴシックの12pt・太字で組み、前の段落の下に26ptの余白を取ります。 |
| コード | `.code filename="ch01-setup/src/App.tsx"` の中に言語付きコードフェンス。ファイルの一部を抜粋するときは、最終版の実ファイルと照合し、たとえば `start-line="9"` と指定します。赤枠の `highlight-lines="9-9"` も実際の行番号で指定します。実ファイルに対応しない記述例は `example="true"` と指定し、行番号を省きます。ソースは文字として組版し、右上には `react_basic` を起点にした相対パスを表示します。 |
| コードの読み方 | `tools/textbook/code_explanations.json` に見本の1件があります。対象コードIDと行番号、元の説明段落IDを対応させます。`source_texts` は原稿と同じ文字列、`source_fragments` の `start`・`end` はその文字列中の範囲です。 |
| 表 | `.table` の中にMarkdownのパイプ表。見出しは中央、データは左に置き、短い表は内容に合わせて幅を絞ります。元の色と強調、外周線とセル罫線をPDFで確認します。 |
| この節のポイント | `.section-points` の中に見出し「この節のポイント」と、`●` で始まる項目を空行で区切って書きます。見出しと項目をまとめて、専用の枠に組みます。 |
| 補足 | `.training-note` の最初の段落を「【補足】localhostとは」の形式で書きます。補足は教材共通の専用枠に組みます。 |
| ブラウザーの表示結果 | 見出し、余白、背景、アドレスバーなどをHTMLや図形で表現し、表示内容と色を実際の動作と照合します。概念図は図形とベクター文字で組み、スクリーンショットは実画面の提示が必要な場合に使用します。 |
| スライド・図 | 画像のIDを原本から取り出した図版と対応させます。スライドは上段を固定し、説明文を下へ組みます。独立図には図番号と枠が付きます。PNGの挿絵と説明文を同じ枠に入れる例では、章設定の `illustrations` に図IDと `caption_id` を指定します。ソースコードを示す図には `file_path` で相対パスを指定し、図の右上に表示します。 |

章内の改ページは原本の開始位置を基準にします。このため、原本由来の前付・章扉・PPT・操作画面をそろえるには、**React教材から取り出した** `source-layout.json` と `assets/` が必要です。見本の座標は、見本の4ページを生成するための設定です。

図版の左右端、スライドと本文の重なり、見出しの孤立、コードの途中欠け、表の線と色を、代表ページをPDF画像にして確認してください。元の版との比較には同じ紙面位置を並べた `comparison.pdf` を使えます。

## 4. 合冊・印刷・索引

React 開発入門では、表紙から数えた通しページで第1～6章の章扉と索引の先頭を奇数、巻末の奥付を偶数にそろえます。合冊時に必要な白紙が直前に入り、目次と索引のページ番号・リンク先も更新されます。[索引原稿](docs/textbook/index.md) の各用語には、本文で解説している箇所の「章ID:ブロックID」を指定します。[奥付の原稿](docs/textbook/colophon.typ) には発行日と版を記載し、書名・副題・教材番号には表紙の値を使います。

原本を取り込んだ教材を合冊する場合は、[合冊設定のひな形](docs/textbook/templates/collections.json) をもとに `docs/textbook/collections.json` を設定します。章順、元PDFの目次ページ、索引と印刷位置は実際の教材に合わせます。章の元ページ範囲は、合計で元PDFの全ページを順番に覆うように指定します。

```powershell
.\.venv\Scripts\python.exe tools/textbook/build_all.py --collection textbook
```

元PDFを取り込む方式の `print_layout` には、「はじめに」と奥付の原稿アンカーを指定します。この方式では、章・付録と索引を奇数ページから始め、奥付を最終の偶数ページに配置します。索引には[索引原稿のひな形](docs/textbook/templates/index.md) を使用できます。

## 別の教材へ持っていくファイル

| コピーする場所 | 役割 |
| --- | --- |
| [tools/textbook](tools/textbook/) | 組版ツール一式。主な書式は `book.typ`、`components.css`、`code.tmTheme`、`index.typ`。取り込み・検査・合冊のPythonスクリプトとEdgeレンダラー、依存関係ファイルもここにあります。 |
| [docs/textbook/chapters/sample](docs/textbook/chapters/sample/) | 動作確認用のMarkdown・書式と座標の設定・図版。 |
| [docs/textbook/templates](docs/textbook/templates/) | 新しい教材で書き始める章設定、合冊設定、索引原稿。 |
| [README.md](README.md) | セットアップと編集手順。 |

プロジェクト直下からの相対パスを参照するため、ディレクトリ構成も一緒にコピーします。教材ごとの `chapter.md`、`source.json`、`source-layout.json`、`assets/` は、各教材の原本に合わせて作ります。コード解説と画像ファイル名の対応表も、利用する教材のブロックIDを登録します。
