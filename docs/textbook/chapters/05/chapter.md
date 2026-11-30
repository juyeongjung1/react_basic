:::: {#page-1 .source-page}

::: {#ch05-number .paragraph}
5
:::

::: {#ch05-title .heading}
第5章 REST API連携による検索機能の実装
:::

::: {#ch05-goals .heading}
章の目標
:::

::: {#ch05-goal-1 .paragraph}
◼ ExpressとSQLiteを使用した<br>REST APIの開発環境を準備できる
:::

::: {#ch05-goal-2 .paragraph}
◼ データベースから商品一覧を取得し、Reactで表示できる
:::

::: {#ch05-goal-3 .paragraph}
◼ クエリパラメータを使用して、キーワード検索を実装できる
:::

::: {#ch05-goal-4 .paragraph}
◼ パスパラメータを使用して、商品の詳細検索を実装できる
:::

::::

:::: {#page-2 .source-page}

::: {#ch05-overview-title .heading}
章の概要
:::

::: {#ch05-overview-slide .slide layout="summary"}
章の概要

■ REST APIの開発環境

■ 全件検索機能の実装

■ キーワード検索機能の実装

■ 詳細検索機能の実装
:::

::: {#ch05-overview-1 .paragraph}
第4章では、あらかじめ用意されたREST APIから商品情報を取得し、Reactで画面に表示する方法を学習しました。
:::

::: {#ch05-overview-2 .paragraph}
この章では、データベースから商品情報を検索するREST APIを作成し、そのAPIと連携した検索画面をReactで実装する方法を学習します。
:::

::: {#ch05-overview-3 .paragraph}
商品情報をデータベースから検索する場合には、主に次の3つのパターンがあります。
:::

::: {#ch05-overview-search-types .table column-widths="25 51 24"}
| 検索の種類 | 操作内容 | 検索結果 |
|---|---|---|
| 全件検索 | 条件を指定せずに、すべての商品を検索する。 | 0件以上（配列） |
| キーワード検索 | 商品名などを条件に、該当する商品を検索する。 | 0件以上（配列） |
| 詳細検索 | 商品番号を指定して、特定の商品を検索する。 | 1件または0件 |
:::

::: {#ch05-overview-5 .paragraph}
全件検索から順に、REST API側の実装とReact側から利用する方法を学習します。React側では、第3章で作成した商品管理システムの画面構成と、第4章で学習した通信処理を組み合わせていきます。
:::

::::

:::: {#page-3 .source-page}

::: {#ch05-51-title .heading}
5.1. REST APIの開発環境
:::

::: {#ch05-51-slide .slide layout="illustration"}
REST APIの開発環境

![REST APIの開発環境](assets/rest-api-environment.svg)
:::

::: {#ch05-51-environment .heading level="minor"}
**第5章で使用する開発環境**
:::

::: {#ch05-51-par-01 .paragraph}
第4章の練習用REST APIでは、ソースコード内に商品データを用意していました。Reactからリクエストが送信されると、そのデータをJSON形式で返すようにしていました。
:::

::: {#ch05-51-par-02 .paragraph}
今回は、商品データをSQLiteのデータベースに保存し、ExpressでSQL文を実行するプログラムを作成します。
:::

::: {#ch05-51-par-03 .paragraph}
REST APIは、Reactとは別のNode.jsプロジェクトとして作成します。第5章では、API用のプロジェクトとして `ch05-api` を使用します。
:::

::: {#ch05-51-prepare-project .step keep-next="1"}
**① REST API用のNode.jsプロジェクトの準備**
:::

::: {#ch05-51-par-04 .paragraph keep-lines="true"}
本研修では、REST API用のプロジェクトをあらかじめ用意しています。VS Codeで<br>`react-basic.code-workspace` を開き、`ch05-api` フォルダーを確認してください。
:::

![REST API用のプロジェクトを確認する](assets/ch05-api-workspace.png){#ch05-51-figure-1}

::: {#ch05-51-figure-1-caption .paragraph}
REST API用のプロジェクトを確認する
:::

::: {#ch05-51-par-05 .paragraph}
`ch05-api` フォルダーのターミナルを開き、初回のみ次のコマンドを実行してください。
:::

::: {#ch05-51-install .code code-label="コンソールの記述例" example="true"}
```powershell
npm install
```
:::

::: {#ch05-51-par-06 .paragraph}
このコマンドを実行すると、APIの作成に必要なExpressがインストールされます。
:::

::: {#ch05-51-project-reference .training-note}
【参考】REST API用のプロジェクトを作成する

新しくREST APIを作成する場合は、API用のフォルダーを用意し、そのフォルダーのターミナルで、次のコマンドを実行します。

``` {#ch05-51-npm-init .powershell code-label="コンソールの記述例" example="true"}
npm init -y
```

npm initは、Node.jsプロジェクトの設定ファイルであるpackage.jsonを作成するためのコマンドです。`-y` を指定すると、質問に回答せずに初期設定で作成できます。

続いて、Expressをインストールします。

``` {#ch05-51-express-install .powershell code-label="コンソールの記述例" example="true"}
npm install express
```

APIを起動するため、package.jsonのscriptsに次の設定を追加します。

``` {#ch05-51-scripts .json code-label="JSONの記述例" example="true"}
"scripts": {
  "start": "node server.cjs",
  "dev": "node --watch server.cjs"
}
```

`npm start` でserver.cjsを実行できます。また、`npm run dev` で起動すると、ソースコードを保存した際にNode.jsがプログラムを自動的に再起動します。

なお、今回配布しているプロジェクトには、上記の設定と初期データを登録済みのデータベースが用意されています。研修中に新しくプロジェクトを作成する必要はありません。
:::

::: {#ch05-51-prepare-database .step keep-next="1"}
**② SQLiteデータベースの準備**
:::

::: {#ch05-51-par-07 .paragraph}
SQLiteでは、データをファイルに保存できます。専用のデータベースサーバーを別途起動する必要はありません。
:::

::: {#ch05-51-database-files .paragraph}
本研修では、商品情報を登録済みの `db/products.db` と、データベースを作成するためのSQL文を記述した `db/products.sql` を配布しています。
:::

::: {#ch05-51-install-extensions .step keep-next="1"}
**1．VS Codeの拡張機能をインストールする**
:::

::: {#ch05-51-extension-intro .paragraph}
SQLiteのデータベースをVS Codeから操作するために、次の2つの拡張機能を使用します。
:::

::: {#ch05-51-extension-table .table column-widths="44 56"}
| 拡張機能 | 用途 |
|---|---|
| SQLite（alexcvzz） | SQL文を実行する。 |
| SQLite3 Editor（yy0931） | テーブルの構成やデータをGUIで確認・編集する。 |
:::

::: {#ch05-51-extension-install-instruction .paragraph}
VS Codeの拡張機能の画面から、それぞれの拡張機能を検索してインストールしてください。既にインストールされている場合は、この作業は不要です。
:::

![SQLiteとSQLite3 Editorをインストールする](assets/extensions.png){#ch05-51-figure-extensions}

::: {#ch05-51-figure-extensions-caption .paragraph}
SQLiteとSQLite3 Editorをインストールする
:::

::: {#ch05-51-view-database .step keep-next="1"}
**2．データベースの内容を確認する**
:::

::: {#ch05-51-open-database .paragraph}
エクスプローラーから `ch05-api` の `db/products.db` を開き、SQLite3 Editorでproductsテーブルを表示してください。別のエディターで開いた場合は、ファイルを右クリックし、［ファイルを開くアプリケーションの選択...（Open with...）］からSQLite3 Editorを選択してください。
:::

![SQLite3 Editorでproductsテーブルの内容を確認する](assets/db-editor.png){#ch05-51-figure-db-editor}

::: {#ch05-51-figure-db-editor-caption .paragraph}
SQLite3 Editorでproductsテーブルの内容を確認する
:::

::: {#ch05-51-editor-description .paragraph}
このように、SQLite3 Editorを使用すると、SQL文を記述しなくてもテーブルのデータを確認できます。また、セルの値を変更したり、新しい行を追加したりすることもできます。
:::

::: {#ch05-51-keep-seed-data .paragraph}
※ データを編集すると、データベースファイルの内容が変更されます。今回は、配布されている商品データをそのまま使用するため、内容の確認だけを行ってください。
:::

:::: {#ch05-51-database-reference .training-note breakable="true"}
【参考】SQLiteデータベースを新しく作成する

ここでは、新しいプロジェクトでSQLiteのデータベースを準備する方法を紹介します。研修では、既にproducts.dbが用意されているため、以下の作業を行う必要はありません。

::: {#ch05-51-reference-step-1 .step}
**1．データベースファイルを作成する**
:::

API用のプロジェクトに `db` フォルダーを作成し、その中に `products.db` という空のファイルを作成します。

※ 既にデータベースファイルが存在する場合は、同じファイルを作成し直さないでください。新しく作成する場合は、別の作業用フォルダーを使用します。

::: {#ch05-51-reference-step-2 .step}
**2．SQL文を実行するデータベースを指定する**
:::

［Ctrl］＋［Shift］＋［P］キーを押してコマンドパレットを開き、［SQLite: Open Database］を選択します。作成した `products.db` を選択してください。

::: {#ch05-51-figure-open-db .note-figure}
![SQL文の実行先となるデータベースを開く](assets/open-db.png)
:::

::: {#ch05-51-reference-step-3 .step}
**3．テーブルを作成するSQL文と初期データを登録するSQL文を用意する**
:::

`db/products.sql` に次のSQL文を記述します。第3章・第4章で使用した商品データと同じ項目を定義しています。

~~~{#ch05-51-create-table .sql code-label="SQL" filename="ch05-api/db/products.sql" start-line="1"}
CREATE TABLE products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  price INTEGER NOT NULL,
  imagePath TEXT NOT NULL
);
~~~

SQLiteでは、整数を扱う型としてINTEGER、文字列を扱う型としてTEXTを使用します。idは主キーとし、新しい商品を登録する際に商品番号を自動採番できるようAUTOINCREMENTを指定しています。

続いて、次のSQL文を記述します。

~~~{#ch05-51-insert .sql code-label="SQL" filename="ch05-api/db/products.sql" start-line="8"}
INSERT INTO products (id, name, price, imagePath) VALUES
  (101, 'ノート', 250, '/images/products/notebook.svg'),
  (102, 'ボールペン', 120, '/images/products/ballpoint-pen.svg'),
  (103, '消しゴム', 100, '/images/products/eraser.svg'),
  (104, 'ファイル', 600, '/images/products/file-folder.svg'),
  (105, 'クリップ', 180, '/images/products/paper-clips.svg'),
  (106, '付箋', 240, '/images/products/sticky-notes.svg');
~~~

これらのSQL文は、配布プロジェクトの `db/products.sql` にも用意されています。新しいプロジェクトでデータベースを作成するときは、このSQLファイルを利用できます。

::: {#ch05-51-reference-step-4 .step}
**4．SQL文を実行する**
:::

作成した `products.sql` をVS Codeで開きます。コマンドパレットから［SQLite: Use Database］を選択し、手順2で開いたデータベースを指定します。

SQLファイルを開いた状態でコマンドパレットから［SQLite: Run Query］を選択し、記述したSQL文を実行します。これにより、productsテーブルの作成と6件の商品データの登録が行われます。

::: {#ch05-51-figure-run-query .note-figure}
![SQL文を実行してテーブルと初期データを作成する](assets/run-query.png)
:::

作成した `products.db` をSQLite3 Editorで開くと、先ほど確認した画面と同様に、productsテーブルのデータを確認できます。

※ テーブルが作成済みのデータベースに、CREATE TABLE文やINSERT文を再度実行する必要はありません。
::::

::: {#ch05-51-prepare-server .step keep-next="1"}
**③ ExpressによるREST APIサーバーの作成**
:::

::: {#ch05-51-par-17 .paragraph}
Expressを使用して、リクエストを受け付けるREST APIサーバーを作成します。
:::

::: {#ch05-51-par-18 .paragraph}
ここでは、Expressの初期化、SQLiteデータベースへの接続、サーバーの起動設定を記述します。商品情報を取得するためのAPIは、次の節から追加します。
:::

::: {#ch05-51-par-19 .paragraph}
`ch05-api` フォルダーの `server.cjs` を確認してください。
:::

::: {#ch05-51-server-full .code code-label="JavaScript" filename="ch05-api/server.cjs" start-line="1"}
```javascript
const express = require('express')
const { DatabaseSync } = require('node:sqlite')

const app = express()
const db = new DatabaseSync('./db/products.db')

app.listen(3000, '127.0.0.1', (error) => {
  if (error) throw error
  console.log('REST API: http://127.0.0.1:3000')
})
```
:::

::: {#ch05-51-syntax .heading level="minor"}
**構文の解説**
:::

::: {#ch05-51-connect-syntax .step keep-next="1"}
**① Expressの使用とデータベースへの接続**
:::

::: {#ch05-51-modules .code code-label="JavaScript" filename="ch05-api/server.cjs" start-line="1"}
```javascript
const express = require('express')
const { DatabaseSync } = require('node:sqlite')

const app = express()
const db = new DatabaseSync('./db/products.db')
```
:::

::: {#ch05-51-par-20 .paragraph}
Node.jsでモジュールを読み込む方法の1つにrequire()があります。今回のREST API側では、CommonJS形式の.cjsファイルを使用しているため、require()を使用します。React側では、これまでどおりimportを使用します。
:::

::: {#ch05-51-par-21 .paragraph}
1行目ではExpressを読み込み、4行目ではExpressのアプリケーションオブジェクトappを作成しています。今後は、このappを使用してHTTPリクエストを受け付ける処理を定義します。
:::

::: {#ch05-51-par-22 .paragraph}
先ほど使用したSQLiteとSQLite3 Editorは、VS Code上でデータベースを準備・確認するための拡張機能です。REST APIのプログラムからSQLiteを操作するためには、Node.js 24系に標準で用意されているnode:sqliteを使用します。追加のnpmパッケージをインストールする必要はありません。
:::

::: {#ch05-51-open-db-from-node .paragraph}
2行目では、node:sqliteからSQLiteのデータベースを操作するためのクラスDatabaseSyncを読み込んでいます。5行目では、先ほど確認した `db/products.db` を開き、そのデータベースを操作するためのオブジェクトdbを作成しています。
:::

::: {#ch05-51-next-db-use .paragraph}
次の節以降では、このdbを使用してSQL文を実行します。
:::

::: {#ch05-51-node-sqlite-warning .paragraph}
※ Node.js 24系のバージョンによっては、node:sqliteの使用時に機能の安定性に関する警告が表示される場合があります。
:::

::: {#ch05-51-listen-syntax .step keep-next="1"}
**② サーバーを起動するための設定**
:::

::: {#ch05-51-listen .code code-label="JavaScript" filename="ch05-api/server.cjs" start-line="7"}
```javascript
app.listen(3000, '127.0.0.1', (error) => {
  if (error) throw error
  console.log('REST API: http://127.0.0.1:3000')
})
```
:::

::: {#ch05-51-par-23 .paragraph}
app.listen()を使用して、HTTPリクエストを受け付けるサーバーを起動します。今回は、ポート番号に3000、サーバーがリクエストを受け付けるIPアドレスに127.0.0.1を指定しています。127.0.0.1は自分のPCを表すIPアドレスです。
:::

::: {#ch05-51-par-24 .paragraph}
サーバーの起動時には、第3引数に指定した関数が呼び出されます。起動時にエラーが発生した場合は、そのエラーを例外として通知し、正常に起動できた場合はターミナルに起動メッセージを出力します。
:::

::: {#ch05-51-par-25 .paragraph}
第4章と第5章のAPIは、どちらもポート番号3000を使用します。第5章のAPIを起動する際は、第4章のAPIを停止しておきます。
:::

::: {#ch05-51-par-26 .paragraph}
ここまでで、REST APIを作成し、SQLiteのデータベースを使用するための準備ができました。次の5.2節では、データベースに対してSQL文を実行し、検索結果をJSON形式で返すAPIを作成します。
:::

::: {#ch05-51-points .section-points}
この節のポイント

● Expressを使用するためのNode.jsプロジェクトを準備できる。

● SQLiteのデータベースを準備し、VS Codeの拡張機能を使用してSQL文の実行やデータの確認ができる。

● node:sqliteのDatabaseSyncを使用して、プログラムからSQLiteのデータベースファイルを開くことができる。

● app.listen()でREST APIサーバーの起動を設定できる。
:::

::::

<!-- CODE id="ch05-51-install" type="コンソールの記述例" example="true" highlight="none" reason="コマンド全体が操作対象" -->

<!-- CODE id="ch05-51-npm-init" type="コンソールの記述例" example="true" highlight="none" reason="コマンド全体が操作対象" -->

<!-- CODE id="ch05-51-express-install" type="コンソールの記述例" example="true" highlight="none" reason="コマンド全体が操作対象" -->

<!-- CODE id="ch05-51-scripts" type="JSONの記述例" example="true" highlight="none" reason="scripts内の追加項目全体が説明対象。通常の新規プロジェクトでの記述例であり、配布版のpackage.json全体ではない。" -->

<!-- CODE id="ch05-51-create-table" path="ch05-api/db/products.sql" lines="1-6" type="SQL" highlight="none" reason="テーブル定義全体が説明対象" -->

<!-- CODE id="ch05-51-insert" path="ch05-api/db/products.sql" lines="8-14" type="SQL" highlight="none" reason="初期データのINSERT文全体が説明対象。参照用のSQLであり、受講者は記述しない。" -->

<!-- CODE id="ch05-51-server-full" path="ch05-api/server.cjs" lines="1-10" type="JavaScript" highlights="制作メタデータA参照" -->

<!-- CODE id="ch05-51-modules" path="ch05-api/server.cjs" lines="1-5" type="JavaScript" highlights="制作メタデータB参照" -->

<!-- CODE id="ch05-51-listen" path="ch05-api/server.cjs" lines="7-10" type="JavaScript" highlights="制作メタデータC参照" -->

:::: {#page-4 .source-page}

::: {#ch05-52-title .heading}
5.2. 全件検索機能の実装
:::

::: {#ch05-52-slide .slide layout="illustration"}
全件検索機能の実装

![全件検索機能の実装](assets/products-overview.png)
:::

::: {#ch05-52-heading-01 .heading level="minor"}
**データベースから商品一覧を取得するには**
:::

::: {#ch05-52-par-01 .paragraph}
第4章では、あらかじめ用意されたREST APIから商品情報を取得しました。
:::

::: {#ch05-52-par-02 .paragraph}
今回は、前節で準備したデータベースを使用して、商品一覧を取得するREST APIを作成します。Reactから商品一覧の取得が依頼されると、ExpressでSQL文を実行し、その検索結果をJSON形式で返します。
:::

::: {#ch05-52-heading-02 .heading level="minor"}
**【サンプル】全件検索機能を実装する**
:::

::: {#ch05-52-heading-03 .step keep-next="1"}
**Expressで全件検索のREST APIを作成する**
:::

::: {#ch05-52-par-03 .paragraph}
商品一覧を取得するREST APIは、`/api/products` に対するGETリクエストを受け付けるように実装します。
:::

::: {#ch05-52-par-04 .paragraph}
通常は、前節で準備したserver.cjsに検索処理を追加します。本研修では節ごとのサンプルを確認できるように、5.2用のファイルを用意しています。
:::

::: {#ch05-52-par-05 .paragraph}
`ch05-api` プロジェクトの `server5_2.cjs` を確認してください。
:::

::: {#ch05-52-api-full .code code-label="JavaScript" filename="ch05-api/server5_2.cjs" start-line="1"}
```javascript
const express = require('express')
const { DatabaseSync } = require('node:sqlite')

const app = express()
const db = new DatabaseSync('./db/products.db')

app.get('/api/products', (req, res) => {
  try {
    const sql = 'SELECT * FROM products ORDER BY id'
    const rows = db.prepare(sql).all()
    res.json(rows)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'データベースの処理に失敗しました。' })
  }
})

app.listen(3000, '127.0.0.1', (error) => {
  if (error) throw error
  console.log('REST API: http://127.0.0.1:3000')
})
```
:::

::: {#ch05-52-par-06 .paragraph}
前節のサーバーの基本コードに、7～16行目の処理を追加しています。
:::

::: {#ch05-52-heading-04 .heading level="minor"}
**構文の解説（REST API側）**
:::

::: {#ch05-52-heading-05 .step keep-next="1"}
**① GETリクエストを受け付ける**
:::

::: {#ch05-52-route .code code-label="JavaScript" filename="ch05-api/server5_2.cjs" start-line="7"}
```javascript
app.get('/api/products', (req, res) => {
```
:::

::: {#ch05-52-par-07 .paragraph}
app.get()は、指定したURLのパスへのGETリクエストを受け付けるためのExpressのメソッドです。
:::

::: {#ch05-52-par-08 .paragraph}
第1引数にリクエスト先のURLのパス、第2引数にリクエストを受け取ったときに実行する関数を指定します。
:::

::: {#ch05-52-table-1 .table column-widths="35 65"}
| 記述 | 役割 |
|---|---|
| `'/api/products'` | GETリクエストを受け付けるURLのパス。 |
| `(req, res) => { ... }` | リクエストを受け付けたときに実行する関数。 |
:::

::: {#ch05-52-par-09 .paragraph}
第2引数に指定する関数の引数reqにはリクエストの情報が、resにはレスポンスを返すためのオブジェクトが渡されます。reqは検索条件などを取得するときに使用し、resは処理結果をクライアントへ返すときに使用します。
:::

::: {#ch05-52-par-10 .paragraph}
今回の全件検索では、検索条件がないためreqから値を取り出す処理は記述していません。
:::

::: {#ch05-52-heading-06 .step keep-next="1"}
**② SQL文を実行して検索結果を取得する**
:::

::: {#ch05-52-select .code code-label="JavaScript" filename="ch05-api/server5_2.cjs" start-line="9"}
```javascript
    const sql = 'SELECT * FROM products ORDER BY id'
    const rows = db.prepare(sql).all()
```
:::

::: {#ch05-52-par-11 .paragraph}
9行目では、productsテーブルからすべての商品情報を検索するSQL文を定義しています。ORDER BY idを指定しているため、商品番号順に検索結果を取得します。
:::

::: {#ch05-52-par-12 .paragraph}
10行目では、前節で作成したデータベースの接続オブジェクトdbを使用して、SQL文を実行しています。
:::

::: {#ch05-52-table-2 .table column-widths="35 65"}
| メソッド | 役割 |
|---|---|
| `db.prepare(sql)` | 実行するSQL文を準備する。 |
| `.all()` | 準備したSQL文を実行し、すべての検索結果を配列として取得する。 |
:::

::: {#ch05-52-par-13 .paragraph}
検索結果の1行が1つのオブジェクトとなり、複数行の検索結果が配列に格納されます。該当するデータが1件もない場合は、空配列が返されます。
:::

![SQLの検索結果をオブジェクトの配列として受け取る](assets/products-query.svg){#ch05-52-figure-1}

::: {#ch05-52-figure-1-caption .paragraph}
SQLの検索結果をオブジェクトの配列として受け取る
:::

::: {#ch05-52-heading-07 .step keep-next="1"}
**③ 検索結果をJSON形式で返す**
:::

::: {#ch05-52-json .code code-label="JavaScript" filename="ch05-api/server5_2.cjs" start-line="11"}
```javascript
    res.json(rows)
```
:::

::: {#ch05-52-par-14 .paragraph}
res.json()は、引数に指定したデータをJSON形式でクライアントへ返すためのExpressのメソッドです。
:::

::: {#ch05-52-par-15 .paragraph}
今回は、検索結果が格納されているrowsを指定しています。そのため、React側には複数の商品情報がJSONの配列として返されます。
:::

::: {#ch05-52-heading-08 .step keep-next="1"}
**④ SQLの実行に失敗した場合の処理**
:::

::: {#ch05-52-catch .code code-label="JavaScript" filename="ch05-api/server5_2.cjs" start-line="8"}
```javascript
  try {
    const sql = 'SELECT * FROM products ORDER BY id'
    const rows = db.prepare(sql).all()
    res.json(rows)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'データベースの処理に失敗しました。' })
  }
```
:::

::: {#ch05-52-par-16 .paragraph}
SQL文の実行時にエラーが発生した場合に備え、tryとcatchを使用しています。
:::

::: {#ch05-52-par-17 .paragraph}
正常に検索できた場合は、11行目のres.json()で検索結果を返します。この場合のHTTPステータスコードは200です。
:::

::: {#ch05-52-par-18 .paragraph}
エラーが発生した場合は、catchブロック内でエラーの内容をサーバー側のターミナルに出力し、14行目でHTTPステータスコード500とエラーメッセージを返します。
:::

::: {#ch05-52-par-19 .paragraph}
res.status(500)は、レスポンスのHTTPステータスコードを500（サーバー内部のエラー）に設定します。続けてjson()を呼び出すことで、エラーの情報をJSON形式で返します。
:::

::: {#ch05-52-par-20 .paragraph}
React側では、第4章で学習したtryとcatchによる通信エラーへの対応を使用できます。
:::

::: {#ch05-52-heading-09 .heading level="minor"}
**REST APIの動作確認**
:::

::: {#ch05-52-par-21 .paragraph}
1．第4章のREST APIが起動している場合は、`ch04-api` のターミナルで［Ctrl］＋［C］キーを押して停止してください。
:::

::: {#ch05-52-par-22 .paragraph}
2．`ch05-api` のターミナルで、前節のデータベースの準備が完了していることを確認し、次のコマンドを実行してください。
:::

::: {#ch05-52-start .code code-label="コンソールの記述例" example="true"}
```powershell
npm run dev:5.2
```
:::

::: {#ch05-52-par-23 .paragraph}
※ 本研修では、5.2のAPIを起動するためのdev:5.2スクリプトを用意しています。
:::

::: {#ch05-52-par-24 .paragraph}
3．Webブラウザーのアドレスバーに、次のURLを入力してください。
:::

::: {#ch05-52-par-25 .paragraph}
`http://127.0.0.1:3000/api/products`
:::

::: {#ch05-52-par-26 .paragraph}
データベースから取得した6件の商品情報がJSON形式で表示されれば、検索APIの実装は完了です。
:::

![データベースから取得した商品情報がJSON形式で返される](assets/products-json.png){#ch05-52-figure-2}

::: {#ch05-52-figure-2-caption .paragraph}
データベースから取得した商品情報がJSON形式で返される
:::

::: {#ch05-52-heading-10 .heading level="minor"}
**ReactからREST APIを利用する**
:::

::: {#ch05-52-par-27 .paragraph}
ここからは、第3章で作成した商品管理システムの商品一覧画面に、第4章で学習した通信処理を組み合わせます。
:::

::: {#ch05-52-par-28 .paragraph}
第3章では、商品情報を固定の配列として定義していました。今回はその配列をstateで管理し、REST APIから取得した商品情報で更新します。
:::

::: {#ch05-52-par-29 .paragraph}
`ch05-basic` プロジェクトの `src/samples/sample5_2/pages/ProductListPage.tsx` を確認してください。商品一覧画面の通信処理は、次のように記述しています。
:::

::: {#ch05-52-react-logic .code code-label="TSX" filename="ch05-basic/src/samples/sample5_2/pages/ProductListPage.tsx" start-line="1"}
```tsx
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import axios from 'axios'
import ProductCard from '../components/ProductCard'

type Product = {
  id: number
  name: string
  price: number
  imagePath: string
}

export default function ProductListPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [errorMessage, setErrorMessage] = useState('')

  async function loadProducts() {
    try {
      const response = await axios.get<Product[]>('/api/products')
      setProducts(response.data)
    } catch (error) {
      console.error(error)
      setErrorMessage('商品情報の取得に失敗しました。')
    }
  }

  useEffect(() => {
    loadProducts()
  }, [])
```
:::

::: {#ch05-52-par-30 .paragraph}
商品情報を取得する関数loadProducts()を定義し、useEffect()から呼び出しています。取得した商品データの配列はproductsのstateに格納されます。通信に失敗した場合はerrorMessageのstateを更新します。これらの処理は、第4章で学習した方法と同じです。
:::

::: {#ch05-52-par-31 .paragraph}
取得した商品情報を表示する部分では、第3章と同じようにmap()を使用し、ProductCardコンポーネントに商品情報をPropsとして渡します。
:::

::: {#ch05-52-react-cards .code code-label="TSX" filename="ch05-basic/src/samples/sample5_2/pages/ProductListPage.tsx" start-line="40"}
```tsx
      <div className="row g-3">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            name={product.name}
            price={product.price}
            imagePath={product.imagePath}
          />
        ))}
      </div>
```
:::

::: {#ch05-52-par-32 .paragraph}
商品データをソースコード内に記述する代わりに、REST APIから取得したデータでproductsを更新することで、既存の商品カードをそのまま利用できます。
:::

::: {#ch05-52-heading-11 .heading level="minor"}
**Reactの動作確認**
:::

::: {#ch05-52-par-33 .paragraph}
1．`ch05-api` のREST APIを起動したまま、`ch05-basic` フォルダーで初回のみnpm installを実行し、開発サーバーを起動してください。
:::

::: {#ch05-52-par-34 .paragraph}
2．ブラウザーで［5.2 全件検索機能の実装］を選択し、共通メニューの［商品一覧］をクリックしてください。
:::

::: {#ch05-52-par-35 .paragraph}
商品番号101～106の6件の商品情報が商品カードとして表示されます。
:::

![データベースから取得した商品情報を商品カードに表示する](assets/products-sample.png){#ch05-52-figure-3}

::: {#ch05-52-figure-3-caption .paragraph}
データベースから取得した商品情報を商品カードに表示する
:::

::: {#ch05-52-par-36 .paragraph}
※ 画面を表示するためのURLと、商品情報を取得するためのAPIのURLは異なります。本研修の配布サンプルでは、節ごとの画面を区別するために画面表示用のURLに `/sample-5-2` が付いていますが、APIのURLは `/api/products` のままです。
:::

::: {#ch05-52-sqlite-note .training-note}
【補足】DatabaseSyncを使用する理由

本研修では、ReactとREST APIの連携を学習するため、SQL文の実行と結果の受け取りを簡潔に記述できるDatabaseSyncを使用しています。

DatabaseSyncでは、SQLの実行中にサーバーのほかの処理が待たされる場合があります。

実務で同時アクセスの多いAPIを作成する際には、非同期でデータベースを操作する方法もあります。ただし、構文がやや複雑になるため、本研修では割愛します。
:::

::: {#ch05-52-heading-12 .heading level="minor"}
**【確認演習】全件検索機能を実装する**
:::

::: {#ch05-52-par-37 .paragraph}
講義サンプルと同様に、データベースから商品一覧を取得するREST APIを作成し、Reactの商品一覧画面に表示するようにしましょう。
:::

::: {#ch05-52-par-38 .paragraph}
REST APIの基本構成、データベースの初期化用ファイル、商品一覧画面の基本構成は、あらかじめ用意されています。
:::

::: {#ch05-52-heading-13 .step keep-next="1"}
**① REST API側の実装**
:::

::: {#ch05-52-par-39 .paragraph}
1．`ch05-api` のREST APIを停止してください。
:::

::: {#ch05-52-par-40 .paragraph}
2．`ch05-api-q` プロジェクトの `server5_2.cjs` を開いてください。
:::

::: {#ch05-52-par-41 .paragraph}
3．コード内の➀～➃の番号付きコメントを確認し、指示された箇所を実装してください。➀は確認、➁～➃は実装問題です。
:::

::: {#ch05-52-par-42 .paragraph}
4．編集したファイルを保存してください。`ch05-api-q` フォルダーの `db/products.db` が用意されていることを確認します。`ch05-api-q` のターミナルで初回のみnpm installを実行し、次のコマンドで演習用REST APIを起動してください。
:::

::: {#ch05-52-q-start .code code-label="コンソールの記述例" example="true"}
```powershell
npm run dev:5.2
```
:::

::: {#ch05-52-heading-14 .step keep-next="1"}
**② React側の実装**
:::

::: {#ch05-52-par-43 .paragraph}
5．`ch05-basic-q` プロジェクトの `src/exercises/q5_2/pages/ProductListPage.tsx` を開いてください。
:::

::: {#ch05-52-par-44 .paragraph}
6．コード内の➄～➅の番号付きコメントを確認してください。➄は確認、➅は実装問題です。取得した商品情報が画面に表示されるように変更してください。
:::

::: {#ch05-52-par-45 .paragraph}
7．編集したファイルを保存し、`ch05-basic-q` の開発サーバーを起動してください。初回のみnpm installを実行してください。
:::

::: {#ch05-52-heading-15 .heading level="minor"}
**動作確認**
:::

::: {#ch05-52-par-46 .paragraph}
8．ブラウザーで `http://127.0.0.1:3000/api/products` を開き、6件の商品情報がJSON形式で返されることを確認してください。
:::

::: {#ch05-52-par-47 .paragraph}
9．演習用のReact画面で［5.2 全件検索機能の実装］を選択し、共通メニューの［商品一覧］をクリックしてください。
:::

::: {#ch05-52-par-48 .paragraph}
商品番号101～106の6件の商品情報が表示され、各商品の商品名と単価が正しければ、演習完了です。
:::

![REST APIを利用して6件の商品情報を一覧表示できることを確認する](assets/products-exercise.png){#ch05-52-figure-4}

::: {#ch05-52-figure-4-caption .paragraph}
REST APIを利用して6件の商品情報を一覧表示できることを確認する
:::

::: {#ch05-52-par-49 .paragraph}
次の5.3節では、検索条件をREST APIに渡し、条件に該当する商品を表示する方法を学習します。
:::

::: {#ch05-52-points .section-points}
この節のポイント

● app.get()を使用すると、指定したURLのパスへのGETリクエストを受け付けられる。

● db.prepare(sql).all()を使用すると、SQL文を実行し、すべての検索結果を配列として取得できる。

● res.json()を使用すると、検索結果をJSON形式で返すことができる。

● React側では、第4章で学習した通信処理を使用し、データベースから取得した商品情報を画面に表示できる。
:::

::::

<!-- CODE id="ch05-52-api-full" path="ch05-api/server5_2.cjs" lines="1-21" type="JavaScript" highlights="制作メタデータ参照" -->

<!-- CODE id="ch05-52-route" path="ch05-api/server5_2.cjs" lines="7" type="JavaScript" highlight="none" reason="掲載したリクエスト受け付けの定義全体が説明対象" -->

<!-- CODE id="ch05-52-select" path="ch05-api/server5_2.cjs" lines="9-10" type="JavaScript" highlights="制作メタデータ参照" -->

<!-- CODE id="ch05-52-json" path="ch05-api/server5_2.cjs" lines="11" type="JavaScript" highlight="none" reason="1行全体が説明対象" -->

<!-- CODE id="ch05-52-catch" path="ch05-api/server5_2.cjs" lines="8-15" type="JavaScript" highlights="制作メタデータ参照" -->

<!-- CODE id="ch05-52-start" type="コンソールの記述例" example="true" highlight="none" reason="コマンド全体が操作対象" -->

<!-- CODE id="ch05-52-react-logic" path="ch05-basic/src/samples/sample5_2/pages/ProductListPage.tsx" lines="1-29" type="TSX" highlights="制作メタデータ参照" -->

<!-- CODE id="ch05-52-react-cards" path="ch05-basic/src/samples/sample5_2/pages/ProductListPage.tsx" lines="40-50" type="TSX" highlight="none" reason="第3章で学習済みの参照用コード。今回の学習対象は取得元の変更であり、既存のProps・mapの構文を強調しない" -->

<!-- CODE id="ch05-52-q-start" type="コンソールの記述例" example="true" highlight="none" reason="コマンド全体が操作対象" -->
