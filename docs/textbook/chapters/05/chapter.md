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
このコマンドを実行すると、APIの作成に必要なExpressと、開発中のサーバーを自動的に再起動するためのnodemonがインストールされます。
:::

::: {#ch05-51-project-reference .training-note breakable="true"}
【参考】REST API用のプロジェクトを作成する

新しくREST APIを作成する場合は、API用のフォルダーを用意し、そのフォルダーのターミナルで、次のコマンドを実行します。

~~~{#ch05-51-npm-init .powershell code-label="コンソールの記述例" example="true"}
npm init -y
~~~

npm initは、Node.jsプロジェクトの設定ファイルであるpackage.jsonを作成するためのコマンドです。`-y` を指定すると、質問に回答せずに初期設定で作成できます。

続いて、Expressをインストールします。

~~~{#ch05-51-express-install .powershell code-label="コンソールの記述例" example="true"}
npm install express
~~~

次に、開発用のツールであるnodemonをインストールします。

~~~{#ch05-51-nodemon-install .powershell code-label="コンソールの記述例" example="true"}
npm install -D nodemon
~~~

**nodemon（ノードモン）** は、Node.jsのプログラムを実行し、ソースコードの変更を検知するとプログラムを自動的に再起動するツールです。`-D` を指定することで、開発時に使用するライブラリとしてpackage.jsonのdevDependenciesに登録されます。

APIを起動するため、package.jsonのscriptsに次の設定を追加します。

~~~{#ch05-51-scripts .json code-label="JSONの記述例" example="true"}
"scripts": {
  "start": "node server.cjs",
  "dev": "nodemon --ext cjs server.cjs"
}
~~~

`dev` は、nodemonを使用してserver.cjsを実行するための設定です。`--ext cjs` は、拡張子が.cjsのファイルの変更を監視するために指定しています。

第1章では、VS CodeのNPMスクリプトを使用して、Reactの開発サーバーを起動しました。REST APIも同様に、package.jsonのscriptsに起動用の設定を用意しておくことで、**NPMスクリプトからマウス操作で起動できるようになります。**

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

![SQLite（alexcvzz）のインストール状態を確認する](assets/extensions.png){#ch05-51-figure-extensions}

::: {#ch05-51-figure-extensions-caption .paragraph}
SQLite（alexcvzz）のインストール状態を確認する
:::

![SQLite3 Editor（yy0931）のインストール状態を確認する](assets/sqlite3-editor-extension.png){#ch05-51-figure-editor-extension}

::: {#ch05-51-figure-editor-extension-caption .paragraph}
SQLite3 Editor（yy0931）のインストール状態を確認する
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

API用のプロジェクトに `db` フォルダーを作成し、その中に `products.db` という空のファイルを作成します。今回の配布サンプルと同じ構成で作成する場合、データベースのファイルパスは `ch05-api/db/products.db` となります。

※ 本研修の配布プロジェクトには、既に商品情報を登録したデータベースが用意されています。配布済みのファイルを作成し直したり、次のSQL文を再実行したりする必要はありません。新しくデータベースを作成する場合は、データの入っていない新規ファイルを使用してください。

::: {#ch05-51-reference-step-2 .step}
**2．SQL文を実行するデータベースを指定する**
:::

［Ctrl］＋［Shift］＋［P］キーを押してコマンドパレットを開き、［SQLite: Open Database］を選択します。`products.db` を検索し、作成したデータベースファイルを選択してください。次の図では、配布サンプルと同じ `ch05-api/db/products.db` を選択しています。

::: {#ch05-51-figure-open-command .note-figure}
![SQLite: Open Databaseを選択する](assets/open-command.png)
:::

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

::: {#ch05-51-figure-use-db .note-figure}
![SQLite: Use Databaseで実行先を指定する](assets/use-db.png)
:::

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

<!-- CODE id="ch05-51-nodemon-install" example="true" highlight="none" reason="コマンド全体が操作対象" -->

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

![全件検索機能の実装](assets/products-overview.svg)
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
通常は、前節で準備したserver.cjsに検索処理を追加します。本研修では、節ごとの完成サンプルを残し、必要なAPIを選んで起動できるように、5.2用のファイル `server5_2.cjs` を用意しています。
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
前節のサーバーの基本コードに、7～16行目の処理を追加しています。全件検索のREST APIを実装するうえで、特に重要なのは、次の3つの処理です。
:::

::: {#ch05-52-par-06-2 .paragraph}
1．GETリクエストを受け付ける。（7行目）
:::

::: {#ch05-52-par-06-3 .paragraph}
2．SQL文を実行し、複数件の検索結果を配列として取得する。（9～10行目）
:::

::: {#ch05-52-par-06-4 .paragraph}
3．取得した検索結果をJSON形式でクライアントに返す。（11行目）
:::

::: {#ch05-52-par-06-5 .paragraph}
それぞれの処理について確認しましょう。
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
第1引数には、リクエストを受け付けるURLのパスを指定します。第2引数には、そのURLにGETリクエストが送信されたときに実行する関数を指定します。
:::

::: {#ch05-52-objects .paragraph}
ここで、アロー関数の引数である **reqとres** に注目してください。Expressはリクエストを受け付けたときに、この関数を呼び出し、リクエストとレスポンスを扱うためのオブジェクトを渡します。
:::

::: {#ch05-52-table-1 .table column-widths="24 31 45"}
| 引数 | 意味 | 役割 |
|---|---|---|
| req（request） | リクエストオブジェクト | クライアントから送られた情報を取得する。 |
| res（response） | レスポンスオブジェクト | 処理結果をクライアントへ返すために使用する。 |
:::

::: {#ch05-52-par-09 .paragraph}
例えば、商品名などの検索条件が送られてきた場合は、reqからその値を取得します。一方、データベースを検索して得られた結果を返すときは、resを使用します。
:::

::: {#ch05-52-par-10 .paragraph}
今回の全件検索では、検索条件を指定しないため、reqから値を取り出す処理は記述していません。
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
| 記述 | 役割 |
|---|---|
| `db.prepare(sql)` | 実行するSQL文を準備する。 |
| `.all()` | SQL文を実行し、取得したすべての行を配列として返す。 |
:::

::: {#ch05-52-par-13 .paragraph}
**複数件の検索結果を取得する可能性がある場合は、all()を使用します。** 全件検索だけでなく、次の5.3節で学習するキーワード検索も、条件に該当する商品が複数件存在する可能性があるため、all()を使用します。
:::

::: {#ch05-52-par-13-2 .paragraph}
ここで重要なのは、実際に取得できた件数ではなく、検索結果として複数件が返される可能性があるかどうかです。all()は、検索結果が1件だけの場合でも、その1件を含む配列を返します。検索結果が0件の場合は空配列を返します。
:::

::: {#ch05-52-par-13-3 .paragraph}
10行目の `rows` は、データベースから取得した検索結果を受け取るための定数です。検索結果の1行が1つのJavaScriptオブジェクトとなり、列名がプロパティ名になります。今回の場合は、6件の商品オブジェクトが格納された配列がrowsに代入されます。
:::

::: {#ch05-52-par-13-4 .paragraph}
なお、商品番号で特定の商品1件を検索する場合は、get()を使用する方法があります。get()については、5.4節で学習します。
:::

::: {#ch05-52-heading-07 .step keep-next="1"}
**③ 検索結果をJSON形式で返す**
:::

::: {#ch05-52-json .code code-label="JavaScript" filename="ch05-api/server5_2.cjs" start-line="10"}
```javascript
    const rows = db.prepare(sql).all()
    res.json(rows)
```
:::

::: {#ch05-52-par-14 .paragraph}
SQL文を実行しただけでは、検索結果はまだReact側に送信されていません。10行目でデータベースから取得した商品情報は、REST API側のrowsに格納されている状態です。
:::

::: {#ch05-52-par-15 .paragraph}
そこで、11行目の **res.json(rows)** を使用します。res.json()は、引数に指定したデータをJSON形式に変換し、HTTPレスポンスとしてクライアントに返すためのExpressのメソッドです。
:::

::: {#ch05-52-par-15-2 .paragraph}
つまり、データベースから取得した検索結果をクライアントへ返すには、次の2つの処理が必要です。
:::

::: {#ch05-52-par-15-3 .paragraph}
1．all()でSQL文を実行し、検索結果の配列をrowsに格納する。
:::

::: {#ch05-52-par-15-4 .paragraph}
2．res.json(rows)でその配列をJSON形式に変換し、React側に返す。
:::

::: {#ch05-52-par-15-5 .paragraph}
**rowsは検索結果を格納する定数、resはその結果をクライアントに返すためのオブジェクト** です。両者を混同しないようにしましょう。
:::

![データベースから取得した検索結果をJSON形式でReactに返す](assets/products-query.svg){#ch05-52-figure-1}

::: {#ch05-52-figure-1-caption .paragraph}
データベースから取得した検索結果をJSON形式でReactに返す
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
1．第4章のREST APIが起動している場合は、そのAPIを起動したターミナルを選択し、［ターミナルの強制終了］（ごみ箱のアイコン）をクリックして停止してください。第4章と第5章のAPIは同じポート番号3000を使用するため、同時に起動することはできません。
:::

::: {#ch05-52-par-22 .paragraph}
2．第1章1.5節と同様に、VS Codeのエクスプローラーにある［Npm スクリプト］を開いてください。表示されていない場合は、エクスプローラーの［…］メニューから［Npm スクリプト］を選択します。
:::

::: {#ch05-52-npm-instruction .paragraph}
`ch05-api` のpackage.jsonを展開すると、起動用のスクリプトが表示されます。今回は、5.2のREST APIを起動するため、**dev:5.2の右側にある［▷］（実行ボタン）をクリックしてください。**
:::

![NPMスクリプトからdev:5.2を実行する（配布版ではこの下にdev:5.3とdev:5.4も表示されます）](assets/npm-api-run.png){#ch05-52-figure-npm-run}

::: {#ch05-52-figure-npm-run-caption .paragraph}
NPMスクリプトからdev:5.2を実行する（配布版ではこの下にdev:5.3とdev:5.4も表示されます）
:::

::: {#ch05-52-npm-started .paragraph}
正常に起動すると、画面下部のターミナルに次の起動メッセージが表示されます。
:::

::: {#ch05-52-api-start-message .code code-label="コンソールの表示例" example="true"}
```text
REST API: http://127.0.0.1:3000
```
:::

::: {#ch05-52-npm-restart .paragraph}
nodemonを使用しているため、APIのソースコードを変更して保存すると、サーバーが自動的に再起動します。
:::

::: {#ch05-52-par-24 .paragraph}
3．Webブラウザーのアドレスバーに、次のURLを入力してください。
:::

::: {#ch05-52-par-25 .paragraph}
`http://127.0.0.1:3000/api/products`
:::

::: {#ch05-52-par-26 .paragraph}
データベースから取得した6件の商品情報がJSON形式で表示されれば、検索APIは正常に動作しています。
:::

![データベースから取得した商品情報がJSON形式で返される](assets/products-json.png){#ch05-52-figure-2}

::: {#ch05-52-figure-2-caption .paragraph}
データベースから取得した商品情報がJSON形式で返される
:::

::: {#ch05-52-switch .step keep-next="1"}
**REST APIの切り替え**
:::

::: {#ch05-52-switch-instruction .paragraph}
ほかのサンプルや確認演習のREST APIを起動する場合は、現在起動しているREST APIのターミナルを選択し、［ターミナルの強制終了］（ごみ箱のアイコン）をクリックしてください。その後、NPMスクリプトから使用するAPIを選択して起動します。
:::

![起動中のREST APIを停止する](assets/npm-api-stop.png){#ch05-52-figure-npm-stop}

::: {#ch05-52-figure-npm-stop-caption .paragraph}
起動中のREST APIを停止する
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
商品情報を取得する関数loadProducts()を定義し、useEffect()から呼び出しています。
:::

::: {#ch05-52-par-30-2 .paragraph}
19行目のaxios.get()によってGETリクエストを送信すると、REST API側で先ほど確認した検索処理が実行されます。REST APIが `res.json(rows)` で返した商品データは、React側でAxiosの `response.data` から取得できます。
:::

::: {#ch05-52-par-30-3 .paragraph}
20行目の `setProducts(response.data)` で取得した商品データの配列をstateに格納します。その結果、商品一覧が更新されます。
:::

::: {#ch05-52-par-30-4 .paragraph}
通信に失敗した場合はerrorMessageのstateを更新します。通信処理やエラーへの対応は、第4章で学習した方法と同じです。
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
1．`ch05-api` のREST API（dev:5.2）を起動したまま、`ch05-basic` フォルダーで初回のみnpm installを実行してください。NPMスクリプトから `ch05-basic` のdevを実行し、Reactの開発サーバーを起動してください。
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
講義サンプルと同様に、データベースから商品一覧を取得するREST APIを作成し、取得した商品をReactの商品一覧画面に表示しましょう。
:::

::: {#ch05-52-par-38 .paragraph}
REST APIの基本構成、商品情報を登録済みのデータベース、商品一覧画面の基本構成は、あらかじめ用意されています。
:::

::: {#ch05-52-heading-13 .step keep-next="1"}
**① REST API側の実装**
:::

::: {#ch05-52-par-39 .paragraph}
1．講義用の `ch05-api` のREST APIを停止してください。起動したターミナルを選択し、［ターミナルの強制終了］をクリックします。
:::

::: {#ch05-52-par-40 .paragraph}
2．`ch05-api-q` プロジェクトの `server5_2.cjs` を開いてください。
:::

::: {#ch05-52-par-41 .paragraph}
3．コード内の➀～➃の番号付きコメントを確認し、指示された箇所を実装してください。➀は確認、➁～➃は実装問題です。
:::

::: {#ch05-52-par-42 .paragraph}
4．編集したファイルを保存してください。`ch05-api-q/db/products.db` が用意されていることを確認し、初回のみ `ch05-api-q` フォルダーでnpm installを実行してください。VS CodeのNPMスクリプトから、**ch05-api-qのdev:5.2** を実行し、演習用のREST APIを起動してください。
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
7．編集したファイルを保存してください。`ch05-basic-q` フォルダーで初回のみnpm installを実行し、NPMスクリプトから `ch05-basic-q` のdevを実行してください。
:::

::: {#ch05-52-heading-15 .heading level="minor"}
**動作確認**
:::

::: {#ch05-52-par-46 .paragraph}
8．➁のSQL文で商品番号の昇順を指定したことを確認してください。ブラウザーで `http://127.0.0.1:3000/api/products` を開きます。JSON形式で返された6件の商品情報が、商品番号の小さい順（101～106）に並んでいることを確認してください。
:::

::: {#ch05-52-par-47 .paragraph}
9．`ch05-basic-q` のターミナルに表示された `Local` のURLを開いてください。画面上部に「第5章の確認演習」と表示されていることを確認し、［5.2 全件検索機能の実装］→［商品一覧］の順にクリックしてください。
:::

::: {#ch05-52-par-48 .paragraph}
商品番号101～106の6件が表示され、商品名と単価が正しければ演習完了です。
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

● 複数件の検索結果を取得する可能性がある場合は、all()を使用する。検索結果は、0件または1件の場合も配列として返される。

● データベースから取得した検索結果はrowsなどの定数に格納し、res.json()を使用してJSON形式でクライアントへ返す。

● React側では、Axiosのresponse.dataから商品データを取得し、stateを更新することで、商品一覧を表示できる。
:::

::::

<!-- CODE id="ch05-52-api-full" path="ch05-api/server5_2.cjs" lines="1-21" type="JavaScript" highlights="制作メタデータ参照" -->

<!-- CODE id="ch05-52-route" path="ch05-api/server5_2.cjs" lines="7" type="JavaScript" highlight="req, resのみ（制作メタデータ参照）" -->

<!-- CODE id="ch05-52-select" path="ch05-api/server5_2.cjs" lines="9-10" type="JavaScript" highlights="制作メタデータ参照" -->

<!-- CODE id="ch05-52-json" path="ch05-api/server5_2.cjs" lines="10-11" type="JavaScript" highlight="11行目のres.json(rows)を赤枠" -->

<!-- CODE id="ch05-52-catch" path="ch05-api/server5_2.cjs" lines="8-15" type="JavaScript" highlights="制作メタデータ参照" -->


<!-- CODE id="ch05-52-api-start-message" type="コンソールの表示例" example="true" highlight="none" reason="1行全体が確認対象" -->

<!-- CODE id="ch05-52-react-logic" path="ch05-basic/src/samples/sample5_2/pages/ProductListPage.tsx" lines="1-29" type="TSX" highlights="制作メタデータ参照" -->

<!-- CODE id="ch05-52-react-cards" path="ch05-basic/src/samples/sample5_2/pages/ProductListPage.tsx" lines="40-50" type="TSX" highlight="none" reason="第3章で学習済みの参照用コード。今回の学習対象は取得元の変更であり、既存のProps・mapの構文を強調しない" -->

:::: {#page-5 .source-page}

::: {#ch05-53-title .heading}
5.3. キーワード検索機能の実装
:::

::: {#ch05-53-slide .slide layout="illustration"}
キーワード検索機能の実装

![キーワード検索機能の実装](assets/keyword-overview.svg)
:::

::: {#ch05-53-heading-01 .heading level="minor"}
**キーワード検索機能を実装するには**
:::

::: {#ch05-53-par-01 .paragraph}
前節では、データベースに登録されているすべての商品情報を取得しました。今回は、商品名の入力欄と［検索］ボタンを追加し、入力されたキーワードに該当する商品だけを表示します。
:::

::: {#ch05-53-par-02 .paragraph}
例えば、「ル」と入力して［検索］ボタンをクリックすると、商品名に「ル」を含むボールペンとファイルの2件が表示されます。
:::

![キーワード検索後の商品一覧（画面イメージ）](assets/keyword-sample-mock.png){#ch05-53-figure-sample}

::: {#ch05-53-figure-sample-caption .paragraph}
キーワード検索後の商品一覧（画面イメージ）
:::

::: {#ch05-53-heading-02 .heading level="minor"}
**【サンプル】キーワード検索機能を実装する**
:::

::: {#ch05-53-par-03 .paragraph}
［検索］ボタンをクリックしてから検索結果が画面に表示されるまでの処理を、実行される順番に沿って確認しましょう。
:::

::: {#ch05-53-step-01 .step keep-next="2"}
**① ［検索］ボタンをクリックする（React）**
:::

::: {#ch05-53-par-04 .paragraph}
`ch05-basic/src/samples/sample5_3/pages/ProductListPage.tsx` を確認してください。
:::

::: {#ch05-53-keyword-state .code code-label="TSX" filename="ch05-basic/src/samples/sample5_3/pages/ProductListPage.tsx" start-line="16"}
```tsx
  const [keyword, setKeyword] = useState('')
```
:::

::: {#ch05-53-react-form .code code-label="TSX" filename="ch05-basic/src/samples/sample5_3/pages/ProductListPage.tsx" start-line="44"}
```tsx
        <input id="keyword" type="text" className="form-control w-auto"
          value={keyword} onChange={(e) => setKeyword(e.target.value)} />
        <button type="button" className="btn btn-primary"
          onClick={() => loadProducts(keyword)}>
          検索
        </button>
```
:::

::: {#ch05-53-par-05 .paragraph}
入力欄とstateを連動させる方法は2.7節と同じです。入力された値はkeywordに保持されます。
:::

::: {#ch05-53-par-06 .paragraph}
47行目では、［検索］ボタンがクリックされたときに、入力されたキーワードを引数としてloadProducts()を呼び出します。「ル」と入力した場合は、loadProducts('ル')が実行されます。
:::

::: {#ch05-53-step-02 .step keep-next="1"}
**② 検索条件をREST APIへ送信する（React）**
:::

::: {#ch05-53-par-07 .paragraph}
次に、loadProducts()の中でREST APIを呼び出す部分を確認します。
:::

::: {#ch05-53-params .code code-label="TSX" filename="ch05-basic/src/samples/sample5_3/pages/ProductListPage.tsx" start-line="18"}
```tsx
  async function loadProducts(searchKeyword: string) {
    setErrorMessage('')
    try {
      const response = await axios.get<Product[]>('/api/products', {
        params: { keyword: searchKeyword }
      })
```
:::

::: {#ch05-53-par-08 .paragraph}
18行目の引数searchKeywordには、「ル」が渡されています。
:::

::: {#ch05-53-par-09 .paragraph}
GETリクエストで検索条件を送信する場合は、URLのパスの後ろに **クエリパラメータ** を指定します。クエリパラメータは `?名前=値` の形式で記述します。
:::

::: {#ch05-53-table-1 .table column-widths="34 66"}
| 検索内容 | リクエスト |
|---|---|
| 全件検索 | `GET /api/products` または `GET /api/products?keyword=` |
| キーワード検索 | `GET /api/products?keyword=ル` |
:::

::: {#ch05-53-par-10 .paragraph}
取得する対象は同じ商品情報なので、URLのパスは変更せず、検索条件をクエリパラメータで指定します。
:::

::: {#ch05-53-par-11 .paragraph}
Axiosでは、**get()の第2引数のparamsに、クエリパラメータの名前と値を指定します。** 22行目の記述によって、名前がkeyword、値が「ル」のクエリパラメータが付いたGETリクエストが送信されます。
:::

::: {#ch05-53-par-12 .paragraph}
※ 実際の通信では日本語などがURLで使用できる形式に変換されます。本節では読みやすいように日本語のまま記述しています。
:::

::: {#ch05-53-par-13 .paragraph}
ここから処理はREST API側へ移ります。React側の24行目以降の処理については、APIから検索結果が返された後に確認します。
:::

::: {#ch05-53-step-03 .step keep-next="2"}
**③ クエリパラメータを受け取る（REST API）**
:::

::: {#ch05-53-par-14 .paragraph}
ここからは、`ch05-api/server5_3.cjs` を確認してください。前節のserver5_2.cjsと同じURLのパスに対するGETリクエストを受け付けます。
:::

::: {#ch05-53-api-receive .code code-label="JavaScript" filename="ch05-api/server5_3.cjs" start-line="7"}
```javascript
app.get('/api/products', (req, res) => {
  try {
    const keyword = req.query.keyword || ''
```
:::

::: {#ch05-53-par-15 .paragraph}
Expressでは、**req.query.パラメータ名** の形式でクエリパラメータの値を取得できます。9行目のreq.query.keywordから「ル」を取得し、定数keywordに格納します。クエリパラメータが省略された場合は、`|| ''` によって空文字列を設定します。
:::

::: {#ch05-53-par-16 .paragraph}
**Axiosのparamsで指定する名前と、Expressのreq.queryで指定する名前は一致させます。**
:::

![ReactからREST APIへ検索条件を渡す流れ](assets/keyword-flow.svg){#ch05-53-figure-params}

::: {#ch05-53-figure-params-caption .paragraph}
ReactからREST APIへ検索条件を渡す流れ
:::

::: {#ch05-53-step-04 .step keep-next="1"}
**④ 検索条件に応じてSQL文を使い分ける（REST API）**
:::

::: {#ch05-53-par-17 .paragraph}
全件検索とキーワード検索では、実行するSQL文が異なります。今回は、クエリパラメータから取得したkeywordの値に応じて、if文で処理を分けます。
:::

::: {#ch05-53-api-branch .code code-label="JavaScript" filename="ch05-api/server5_3.cjs" start-line="10"}
```javascript
    let rows
    if (keyword === '') {
      const sql = 'SELECT * FROM products ORDER BY id'
      rows = db.prepare(sql).all()
    } else {
      const sql = 'SELECT * FROM products WHERE name LIKE ? ORDER BY id'
      rows = db.prepare(sql).all('%' + keyword + '%')
    }
```
:::

::: {#ch05-53-bullet-01 .paragraph}
● keywordが空文字列の場合（11～13行目）：WHERE句のないSELECT文を使用して、すべての商品を取得します。これは5.2の全件検索と同じ処理です。
:::

::: {#ch05-53-bullet-02 .paragraph}
● keywordに値がある場合（14～17行目）：WHERE句を指定したSELECT文を使用して、商品名にキーワードを含む商品を取得します。
:::

::: {#ch05-53-table-2 .table column-widths="18 62 20"}
| 検索条件 | 使用するSQL文 | all()の引数 |
|---|---|---|
| 空欄 | `SELECT * FROM products ORDER BY id` | なし |
| 「ル」 | `SELECT * FROM products WHERE name LIKE ? ORDER BY id` | `'%ル%'` |
:::

::: {#ch05-53-par-18 .paragraph}
このように、**全件検索用とキーワード検索用の2つのSQL文を用意し、検索条件の有無に応じて使い分けます。** どちらの検索結果も同じ変数rowsに格納します。10行目でrowsをif文の外に宣言しているため、if文の後でも検索結果を使用できます。
:::

::: {#ch05-53-placeholder-title .step level="detail" keep-next="1"}
**プレースホルダーに値を設定する**
:::

::: {#ch05-53-par-19 .paragraph}
15行目のSQL文に記述された `?` は、後から値を設定する場所を表す **プレースホルダー** です。16行目のall()の引数に、そのプレースホルダーに対応する値を指定します。
:::

::: {#ch05-53-par-20 .paragraph}
keywordが「ル」の場合、`'%' + keyword + '%'` の結果は `'%ル%'` になります。LIKEの検索条件として前後に%を付けることで、「ル」を含む商品名を検索できます。
:::

![プレースホルダーと検索条件の対応](assets/keyword-bind.svg){#ch05-53-figure-bind}

::: {#ch05-53-figure-bind-caption .paragraph}
プレースホルダーと検索条件の対応
:::

::: {#ch05-53-par-21 .paragraph}
入力された値をSQL文に直接連結するのではなく、プレースホルダーを使用して別に渡します。これにより、入力値がSQL文の構造として解釈されることを防げます。
:::

::: {#ch05-53-par-22 .paragraph}
キーワード検索も複数件の検索結果を取得する可能性があるため、前節と同じall()を使用します。
:::

::: {#ch05-53-step-05 .step keep-next="2"}
**⑤ 検索結果をReact側へ返す（REST API）**
:::

::: {#ch05-53-api-return .code code-label="JavaScript" filename="ch05-api/server5_3.cjs" start-line="18"}
```javascript
    res.json(rows)
```
:::

::: {#ch05-53-par-23 .paragraph}
全件検索、キーワード検索のどちらの場合も、検索結果を格納したrowsをres.json()の引数に指定し、JSON形式でクライアントに返します。該当する商品がない場合も、空配列が返されます。
:::

::: {#ch05-53-step-06 .step keep-next="2"}
**⑥ 受け取った検索結果を画面に表示する（React）**
:::

::: {#ch05-53-par-24 .paragraph}
ここで、最初にREST APIを呼び出した `ProductListPage.tsx` に戻りましょう。
:::

::: {#ch05-53-react-result .code code-label="TSX" filename="ch05-basic/src/samples/sample5_3/pages/ProductListPage.tsx" start-line="24"}
```tsx
      setProducts(response.data)
```
:::

::: {#ch05-53-par-25 .paragraph}
REST API側でres.json(rows)によって返された検索結果は、React側のresponse.dataから取得できます。24行目のsetProducts()でproductsのstateを更新すると、5.2と同じ商品カードの表示処理によって、該当する商品だけが表示されます。
:::

::: {#ch05-53-par-26 .paragraph}
今回の例では、ボールペンとファイルの2件が表示され、products.lengthも2になります。
:::

::: {#ch05-53-par-27 .paragraph}
なお、初期表示時には、次のように空文字列を渡しています。
:::

::: {#ch05-53-effect .code code-label="TSX" filename="ch05-basic/src/samples/sample5_3/pages/ProductListPage.tsx" start-line="32"}
```tsx
  useEffect(() => {
    loadProducts('')
  }, [])
```
:::

::: {#ch05-53-par-28 .paragraph}
初期表示時や入力欄を空にして検索したときは、REST API側の全件検索の分岐が実行されます。入力欄の値が変わっただけでは検索を行わず、［検索］ボタンをクリックしたときに検索を行います。
:::

::: {#ch05-53-step-07 .step keep-next="2"}
**サンプルの動作確認**
:::

::: {#ch05-53-par-29 .paragraph}
起動中のREST APIを停止し、VS Codeの［Npm スクリプト］から `ch05-api` の `dev:5.3` を起動してください。Reactは `ch05-basic` の `dev` を使用します（未起動の場合のみ起動してください）。
:::

::: {#ch05-53-par-30 .paragraph}
［5.3 キーワード検索機能の実装］の［商品一覧］を開き、「ル」と入力して検索し、ボールペンとファイルの2件が表示されることを確認してください。
:::

::: {#ch05-53-heading-03 .heading level="minor"}
**【確認演習】キーワード検索機能を実装する**
:::

::: {#ch05-53-par-31 .paragraph}
講義サンプルと同様に、画面から検索条件を送信し、条件に該当する商品を表示します。次の順番で、指定されたファイルを開き、番号付きコメントの指示に従って実装・確認してください。
:::

::: {#ch05-53-exercise-step-1 .step keep-next="3"}
**1．React側で検索条件を送信する**
:::

::: {#ch05-53-par-32 .paragraph}
`ch05-basic-q/src/exercises/q5_3/pages/ProductListPage.tsx`
:::

::: {#ch05-53-task-01 .paragraph numbered="true"}
➀ ［検索］ボタンのonClickから、入力されたキーワードを通信関数に渡す。
:::

::: {#ch05-53-task-02 .paragraph numbered="true"}
➁ loadProducts()内のAxiosのparamsに検索条件を指定する。
:::

::: {#ch05-53-exercise-step-2 .step keep-next="6"}
**2．REST API側で検索条件を受け取り、検索する**
:::

::: {#ch05-53-par-33 .paragraph}
`ch05-api-q/server5_3.cjs`
:::

::: {#ch05-53-task-03 .paragraph numbered="true"}
➂ クエリパラメータから検索条件を取得する。
:::

::: {#ch05-53-task-04 .paragraph numbered="true"}
➃ if文の全件検索の分岐を確認する。
:::

::: {#ch05-53-task-05 .paragraph numbered="true"}
➄ elseブロック内のSQL文に、商品名の部分一致検索の条件を追加する。
:::

::: {#ch05-53-task-06 .paragraph numbered="true"}
➅ elseブロック内のall()に、プレースホルダーに対応する検索値を指定する。
:::

::: {#ch05-53-task-07 .paragraph numbered="true"}
➆ res.json()で検索結果を返していることを確認する。
:::

::: {#ch05-53-exercise-step-3 .step keep-next="2"}
**3．React側に戻り、検索結果の表示を確認する**
:::

::: {#ch05-53-par-34 .paragraph}
`ch05-basic-q/src/exercises/q5_3/pages/ProductListPage.tsx`
:::

::: {#ch05-53-task-08 .paragraph numbered="true"}
➇ loadProducts()内でresponse.dataを使用し、productsのstateを更新していることを確認する。
:::

::: {#ch05-53-par-35 .paragraph}
編集したファイルを保存してください。起動中の講義用REST APIを停止し、`ch05-api-q` の `dev:5.3` を起動してください。Reactは `ch05-basic-q` の `dev` を使用します（未起動の場合のみ起動してください）。
:::

::: {#ch05-53-par-36 .paragraph keep-next="1"}
［5.3 キーワード検索機能の実装］の［商品一覧］で、次の結果になることを確認してください。
:::

::: {#ch05-53-table-3 .table column-widths="42 58"}
| 入力値 | 検索結果 |
|---|---|
| 初期表示・空欄で検索 | 6件（すべての商品） |
| ル | 2件（ボールペン、ファイル） |
| ノート | 1件（ノート） |
| 鉛筆 | 0件 |
:::

::: {#ch05-53-points .section-points}
この節のポイント

● Axiosのparamsでクエリパラメータを指定し、REST API側のreq.queryで受け取る。

● 検索条件の有無に応じて、全件検索用のSQL文とキーワード検索用のSQL文を使い分ける。

● SQL文のプレースホルダーに対応する値をall()の引数に指定する。

● 検索結果はres.json()で返し、React側ではresponse.dataから取得して画面に表示する。
:::

::::

<!-- CODE id="ch05-53-keyword-state" path="ch05-basic/src/samples/sample5_3/pages/ProductListPage.tsx" lines="16-16" type="TSX" highlight="none" reason="stateの定義1行全体が説明対象。既習のため追加強調は不要。" -->

<!-- CODE id="ch05-53-react-form" path="ch05-basic/src/samples/sample5_3/pages/ProductListPage.tsx" lines="44-49" type="TSX" highlights="制作メタデータ参照" -->

<!-- CODE id="ch05-53-params" path="ch05-basic/src/samples/sample5_3/pages/ProductListPage.tsx" lines="18-23" type="TSX" highlights="制作メタデータ参照" -->

<!-- CODE id="ch05-53-api-receive" path="ch05-api/server5_3.cjs" lines="7-9" type="JavaScript" highlights="制作メタデータ参照" -->

<!-- CODE id="ch05-53-api-branch" path="ch05-api/server5_3.cjs" lines="10-17" type="JavaScript" highlights="制作メタデータ参照" -->

<!-- CODE id="ch05-53-api-return" path="ch05-api/server5_3.cjs" lines="18-18" type="JavaScript" highlight="none" reason="res.json(rows)の1行全体が確認対象。5.2で既習。" -->

<!-- CODE id="ch05-53-react-result" path="ch05-basic/src/samples/sample5_3/pages/ProductListPage.tsx" lines="24-24" type="TSX" highlight="none" reason="既習のstate更新の1行全体が確認対象。" -->

<!-- CODE id="ch05-53-effect" path="ch05-basic/src/samples/sample5_3/pages/ProductListPage.tsx" lines="32-34" type="TSX" highlights="制作メタデータ参照" -->

:::: {#page-6 .source-page}

::: {#ch05-54-title .heading}
5.4. 詳細検索機能の実装
:::

::: {#ch05-54-slide .slide layout="illustration"}
詳細検索機能の実装

![詳細検索機能の実装](assets/detail-overview.svg)
:::

::: {#ch05-54-heading-01 .heading level="minor"}
**詳細検索機能を実装するには**
:::

::: {#ch05-54-par-01 .paragraph}
5.2と5.3では、複数件の検索結果を商品一覧に表示しました。今回は、商品カードの［詳細］をクリックすると、選択した商品の情報をデータベースから取得し、商品詳細画面に表示するようにします。
:::

::: {#ch05-54-par-02 .paragraph}
例えば、商品番号101のノートの［詳細］をクリックすると、ノートの画像、商品名、商品番号、単価が表示されます。
:::

![商品一覧から商品詳細画面へ移動する（画面イメージ）](assets/detail-screen-mock.png){#ch05-54-figure-screen}

::: {#ch05-54-figure-screen-caption .paragraph}
商品一覧から商品詳細画面へ移動する（画面イメージ）
:::

::: {#ch05-54-heading-02 .heading level="minor"}
**【サンプル】詳細検索機能を実装する**
:::

::: {#ch05-54-par-03 .paragraph}
［詳細］をクリックしてから商品情報が画面に表示されるまでの処理を、実行される順番に沿って確認しましょう。
:::

::: {#ch05-54-step-01 .step keep-next="2"}
**① 商品カードの［詳細］をクリックする（React）**
:::

::: {#ch05-54-par-04 .paragraph}
`ch05-basic/src/samples/sample5_4/components/ProductCard.tsx` を確認してください。
:::

::: {#ch05-54-card-link .code code-label="TSX" filename="ch05-basic/src/samples/sample5_4/components/ProductCard.tsx" start-line="26"}
```tsx
          <Link to={`/sample-5-4/products/${id}`}
                className="btn btn-primary">
            詳細
          </Link>
```
:::

::: {#ch05-54-par-05 .paragraph}
26行目のLinkでは、商品番号をURLのパスに指定しています。ノートの場合は、`/sample-5-4/products/101` に移動します。この仕組みは3.5節で学習した方法と同じです。
:::

::: {#ch05-54-par-06 .paragraph}
`routes/AppRoutes.tsx` では、次のルートに対応する商品詳細画面を表示します。
:::

::: {#ch05-54-route .code code-label="TSX" filename="ch05-basic/src/samples/sample5_4/routes/AppRoutes.tsx" start-line="16"}
```tsx
        <Route path="products/:id" element={<ProductDetailPage />} />
```
:::

::: {#ch05-54-par-07 .paragraph}
※ `/sample-5-4` は本研修のサンプルを区別するための画面用のパスです。通常構成でこの商品詳細画面を開くパスは `/products/101` です。
:::

::: {#ch05-54-step-02 .step keep-next="2"}
**② URLから商品番号を取得し、詳細検索の処理を呼び出す（React）**
:::

::: {#ch05-54-par-08 .paragraph}
ここからは `ch05-basic/src/samples/sample5_4/pages/ProductDetailPage.tsx` を確認してください。
:::

::: {#ch05-54-useparams .code code-label="TSX" filename="ch05-basic/src/samples/sample5_4/pages/ProductDetailPage.tsx" start-line="13"}
```tsx
  const { id } = useParams()
```
:::

::: {#ch05-54-par-09 .paragraph}
13行目のuseParams()で、画面のURLの `:id` に対応する値を取得します。この場合、idには文字列の「101」が入ります。
:::

::: {#ch05-54-effect .code code-label="TSX" filename="ch05-basic/src/samples/sample5_4/pages/ProductDetailPage.tsx" start-line="29"}
```tsx
  useEffect(() => {
    if (id !== undefined) {
      loadProduct(id)
    }
  }, [id])
```
:::

::: {#ch05-54-par-10 .paragraph}
31行目で、取得したidを引数としてloadProduct()を呼び出します。useEffectの依存配列にはidを指定します。商品詳細画面が表示されたときや、同じ画面で商品番号が変わったときに、検索処理を実行するためです。idを取得できない場合は検索しません。
:::

::: {#ch05-54-step-03 .step keep-next="2"}
**③ 商品番号をREST APIへ送信する（React）**
:::

::: {#ch05-54-par-11 .paragraph}
次に、loadProduct()の中でREST APIを呼び出す部分を確認します。
:::

::: {#ch05-54-request .code code-label="TSX" filename="ch05-basic/src/samples/sample5_4/pages/ProductDetailPage.tsx" start-line="17"}
```tsx
  async function loadProduct(productId: string) {
    setProduct(null)
    setErrorMessage('')
    try {
      const response = await axios.get<Product>(`/api/products/${productId}`)
```
:::

::: {#ch05-54-par-12 .paragraph}
関数の引数productIdには、先ほど取得した「101」が渡されています。21行目では、APIのURLに商品番号を指定してGETリクエストを送信します。
:::

::: {#ch05-54-par-13 .paragraph}
URLのパスに含まれる可変部分を **パスパラメータ** と呼びます。ここでは商品番号がその値です。第3章では、画面のURLに含まれるこのような値を「URLパラメータ」と呼びました。
:::

::: {#ch05-54-table-01 .table column-widths="38 62"}
| 検索内容 | リクエスト |
|---|---|
| 全件検索（5.2） | `GET /api/products` |
| キーワード検索（5.3） | `GET /api/products?keyword=ル` |
| 詳細検索（5.4） | `GET /api/products/101` |
:::

::: {#ch05-54-par-14 .paragraph}
5.3では同じ商品一覧の絞り込み条件をクエリパラメータで指定しました。今回は商品1件を特定するため、商品番号をパスに指定します。
:::

::: {#ch05-54-par-15 .paragraph}
**画面を表示するURLと、データを取得するAPIのURLは別です。** Reactの画面用URLから取得した商品番号を、APIのURLに指定しています。5.4のAPIのURLには節番号を付けません。
:::

::: {#ch05-54-par-16 .paragraph}
なお、詳細検索の結果は商品1件のオブジェクトなので、axios.get()の型引数は `Product[]` ではなく `Product` にします。
:::

::: {#ch05-54-par-17 .paragraph}
ここから処理はREST API側へ移ります。React側の22行目以降については、検索結果が返された後で確認します。
:::

::: {#ch05-54-step-04 .step keep-next="2"}
**④ パスパラメータを受け取る（REST API）**
:::

::: {#ch05-54-par-18 .paragraph}
ここからは `ch05-api/server5_4.cjs` を確認してください。全件検索・キーワード検索の処理は5.3と同じです。詳細検索では、URLのパスが異なるため、新たにapp.get()を定義します。
:::

::: {#ch05-54-api-receive .code code-label="JavaScript" filename="ch05-api/server5_4.cjs" start-line="25"}
```javascript
app.get('/api/products/:id', (req, res) => {
  try {
    const id = req.params.id
```
:::

::: {#ch05-54-par-19 .paragraph}
25行目では、`/api/products/:id` に対するGETリクエストを受け付けます。`:id` は商品番号によって値が変わる部分です。Expressでは **req.params.パラメータ名** の形式で、パスパラメータの値を取得できます。
:::

::: {#ch05-54-par-20 .paragraph}
`GET /api/products/101` を受け付けると、27行目のreq.params.idから文字列の「101」を取得できます。ReactのuseParams()とExpressのreq.paramsは、それぞれのURLから値を取得する別の仕組みです。
:::

![画面のURLから取得した商品番号をAPIへ渡す流れ](assets/detail-path.svg){#ch05-54-figure-path}

::: {#ch05-54-figure-path-caption .paragraph}
画面のURLから取得した商品番号をAPIへ渡す流れ
:::

::: {#ch05-54-step-05 .step keep-next="1"}
**⑤ 商品番号で1件のデータを検索する（REST API）**
:::

::: {#ch05-54-api-query .code code-label="JavaScript" filename="ch05-api/server5_4.cjs" start-line="28"}
```javascript
    const sql = 'SELECT * FROM products WHERE id = ?'
    const row = db.prepare(sql).get(id)
```
:::

::: {#ch05-54-par-21 .paragraph}
28行目では、商品番号が一致する商品を検索するSELECT文を定義しています。29行目のget()の引数にidを指定すると、プレースホルダー `?` に商品番号の値が設定されます。
:::

::: {#ch05-54-par-22 .paragraph}
例えば、商品番号101の場合は、idが101に一致するノートの情報を取得します。5.3と同様に、検索条件をSQL文へ直接連結するのではなく、プレースホルダーを使用します。
:::

::: {#ch05-54-par-23 .paragraph}
ここで、**all()ではなくget()を使用していること** に注目してください。get()は、検索結果の先頭の1行をJavaScriptオブジェクトとして返します。該当するデータがなければundefinedを返します。今回の検索条件は主キーであるidなので、該当する商品は最大1件です。
:::

::: {#ch05-54-table-02 .table column-widths="23 37 40"}
| 比較項目 | 全件・キーワード検索 | 詳細検索 |
|---|---|---|
| 取得メソッド | all() | get() |
| 想定する検索結果 | 0件以上 | 0件または1件 |
| 戻り値 | オブジェクトの配列（0件は空配列） | 1件のオブジェクト（0件はundefined） |
:::

::: {#ch05-54-par-24 .paragraph}
複数件が該当する可能性のある検索には **all()** を、商品番号で1件を特定する検索には **get()** を使います。今回取得した1件のオブジェクトは、定数rowに格納します。
:::

::: {#ch05-54-step-06 .step keep-next="1"}
**⑥ 検索結果をReact側に返す（REST API）**
:::

::: {#ch05-54-api-return .code code-label="JavaScript" filename="ch05-api/server5_4.cjs" start-line="30"}
```javascript
    if (row === undefined) {
      res.status(404).json({ message: '商品が見つかりません。' })
      return
    }
    res.json(row)
```
:::

::: {#ch05-54-par-25 .paragraph}
商品が存在する場合は、34行目のres.json(row)で、1件の商品情報をJSON形式で返します。商品が存在しない場合は、検索結果がundefinedになるので、HTTPステータスコード404とメッセージを返し、returnでこの処理を終了します。
:::

::: {#ch05-54-par-26 .paragraph}
5.2・5.3では配列を返しましたが、詳細検索では商品1件のオブジェクトを返します。例えば、商品番号101の成功レスポンスは次のようになります。
:::

::: {#ch05-54-json-example .code code-label="JSONの記述例" example="true"}
```json
{
  "id": 101,
  "name": "ノート",
  "price": 250,
  "imagePath": "/images/products/notebook.svg"
}
```
:::

::: {#ch05-54-step-07 .step keep-next="2"}
**⑦ 受け取った商品情報を画面に表示する（React）**
:::

::: {#ch05-54-par-27 .paragraph}
ここで、最初にAPIを呼び出した `ProductDetailPage.tsx` に戻ります。
:::

::: {#ch05-54-state .code code-label="TSX" filename="ch05-basic/src/samples/sample5_4/pages/ProductDetailPage.tsx" start-line="14"}
```tsx
  const [product, setProduct] = useState<Product | null>(null)
```
:::

::: {#ch05-54-par-28 .paragraph}
14行目では、商品1件の情報を管理するstateを定義しています。`Product | null` は、Product型の商品情報またはnullを格納できることを表します。まだ商品情報を取得していない段階ではnullを設定します。
:::

::: {#ch05-54-result .code code-label="TSX" filename="ch05-basic/src/samples/sample5_4/pages/ProductDetailPage.tsx" start-line="22"}
```tsx
      setProduct(response.data)
```
:::

::: {#ch05-54-par-29 .paragraph}
REST API側でres.json(row)によって返された商品情報は、React側でresponse.dataから取得できます。22行目のsetProduct()でstateを更新します。5.2・5.3のように複数件の配列を管理するのではなく、1件の商品情報を管理します。
:::

::: {#ch05-54-display .code code-label="TSX" filename="ch05-basic/src/samples/sample5_4/pages/ProductDetailPage.tsx" start-line="41"}
```tsx
      {product !== null && (
        <div className="card mb-3" style={{ maxWidth: '420px' }}>
          <img src={product.imagePath} alt={product.name}
            className="card-img-top p-3"
            style={{ height: '220px', objectFit: 'contain' }} />
          <div className="card-body">
            <h2 className="h5 card-title">{product.name}</h2>
            <p className="card-text">商品番号：{product.id}</p>
            <p className="card-text">単価：{product.price}円</p>
          </div>
        </div>
      )}
```
:::

::: {#ch05-54-par-30 .paragraph}
41行目では、productがnullではない場合にだけ商品情報を表示しています。商品情報が取得できると、商品名・商品番号・単価・画像が表示されます。取得前や取得に失敗した場合は商品カードを表示しません。取得に失敗したときのエラー表示は5.2と同じです。
:::

::: {#ch05-54-step-08 .step keep-next="2"}
**サンプルの動作確認**
:::

::: {#ch05-54-par-31 .paragraph}
起動中のREST APIを停止し、VS Codeの［Npm スクリプト］から `ch05-api` の `dev:5.4` を起動してください。Reactは `ch05-basic` の `dev` を使用します（未起動の場合のみ起動してください）。
:::

::: {#ch05-54-par-32 .paragraph}
［5.4 詳細検索機能の実装］の［商品一覧］を開き、ノートの［詳細］をクリックしてください。商品番号101、商品名「ノート」、単価250円と商品画像が表示されることを確認します。［商品一覧へ戻る］で一覧へ戻ります。
:::

::: {#ch05-54-heading-03 .heading level="minor"}
**【確認演習】詳細検索機能を実装する**
:::

::: {#ch05-54-par-33 .paragraph}
講義サンプルと同じ詳細検索機能を実装します。以下の順番で対象ファイルを開き、番号付きコメントの指示に従ってください。商品一覧・キーワード検索はあらかじめ完成しています。
:::

::: {#ch05-54-exercise-step-01 .step keep-next="2"}
**1．商品詳細画面へ移動する（React）**
:::

::: {#ch05-54-par-34 .paragraph}
`ch05-basic-q/src/exercises/q5_4/components/ProductCard.tsx`
:::

::: {#ch05-54-par-35 .paragraph}
➀：［詳細］のLinkに、商品番号が指定されていることを確認してください。
:::

::: {#ch05-54-exercise-step-02 .step keep-next="2"}
**2．商品番号を取得し、APIを呼び出す（React）**
:::

::: {#ch05-54-par-36 .paragraph}
`ch05-basic-q/src/exercises/q5_4/pages/ProductDetailPage.tsx`
:::

::: {#ch05-54-par-37 .paragraph}
➁・➂：useParams()での商品番号の取得と、useEffectからloadProduct()を呼び出す処理を確認してください。➃：loadProduct()内のaxios.get()のURLを修正してください。
:::

::: {#ch05-54-exercise-step-03 .step keep-next="2"}
**3．商品番号を受け取り、詳細検索の結果を返す（REST API）**
:::

::: {#ch05-54-par-38 .paragraph}
`ch05-api-q/server5_4.cjs`
:::

::: {#ch05-54-par-39 .paragraph}
`app.get('/api/products/:id', ...)` の処理を確認してください。➄～➆：パスパラメータの取得、SQL文、1件取得の処理を実装してください。➇：検索結果の返却と、存在しない場合の処理を確認してください。
:::

::: {#ch05-54-exercise-step-04 .step keep-next="2"}
**4．検索結果を受け取り、画面を更新する（React）**
:::

::: {#ch05-54-par-40 .paragraph}
再び `ch05-basic-q/src/exercises/q5_4/pages/ProductDetailPage.tsx` を開いてください。
:::

::: {#ch05-54-par-41 .paragraph}
➈：loadProduct()内で取得した商品情報をstateに設定する処理を実装してください。➉：productがnullではない場合に商品情報を表示する部分を確認してください。
:::

::: {#ch05-54-exercise-step-05 .step keep-next="2"}
**動作確認**
:::

::: {#ch05-54-par-42 .paragraph}
起動中のREST APIを停止し、`ch05-api-q` の `dev:5.4` を起動してください。Reactは `ch05-basic-q` の `dev` を使用します（未起動の場合のみ起動してください）。
:::

::: {#ch05-54-par-43 .paragraph keep-next="1"}
［5.4 詳細検索機能の実装］の［商品一覧］を開き、各商品の［詳細］をクリックしたとき、選択した商品情報が表示されることを確認してください。
:::

::: {#ch05-54-table-03 .table column-widths="41 59"}
| 操作 | 確認する表示 |
|---|---|
| ノートの［詳細］ | 商品番号101、ノート、250円、画像 |
| ボールペンの［詳細］ | 商品番号102、ボールペン、120円、画像 |
| ［商品一覧へ戻る］ | 商品一覧に戻る |
:::

::: {#ch05-54-par-44 .paragraph}
さらに、ブラウザーで詳細画面のURLの末尾を存在しない商品番号（例：999）に変更した場合に、商品情報が表示されずエラーメッセージが表示されることを確認してください。
:::

::: {#ch05-54-points .section-points}
この節のポイント

● URLのパスに商品番号を指定し、REST API側ではreq.paramsからその値を取得できる。

● 複数件の検索にはall()、特定の1件を取得する検索にはget()を使用する。

● get()は該当するデータがない場合にundefinedを返す。該当する商品がなければ、REST APIがHTTP 404を返す。

● 商品1件のJSONオブジェクトをresponse.dataから取得し、stateを更新して詳細画面に表示する。
:::

::::

<!-- CODE id="ch05-54-card-link" path="ch05-basic/src/samples/sample5_4/components/ProductCard.tsx" lines="26-29" type="TSX" highlights="制作メタデータ参照" -->

<!-- CODE id="ch05-54-route" path="ch05-basic/src/samples/sample5_4/routes/AppRoutes.tsx" lines="16-16" type="TSX" highlight="none" reason="既習のルート定義1行全体が確認対象。" -->

<!-- CODE id="ch05-54-useparams" path="ch05-basic/src/samples/sample5_4/pages/ProductDetailPage.tsx" lines="13-13" type="TSX" highlight="none" reason="3.5で学習済みの1行全体が確認対象。" -->

<!-- CODE id="ch05-54-effect" path="ch05-basic/src/samples/sample5_4/pages/ProductDetailPage.tsx" lines="29-33" type="TSX" highlights="制作メタデータ参照" -->

<!-- CODE id="ch05-54-request" path="ch05-basic/src/samples/sample5_4/pages/ProductDetailPage.tsx" lines="17-21" type="TSX" highlights="制作メタデータ参照" -->

<!-- CODE id="ch05-54-api-receive" path="ch05-api/server5_4.cjs" lines="25-27" type="JavaScript" highlights="制作メタデータ参照" -->

<!-- CODE id="ch05-54-api-query" path="ch05-api/server5_4.cjs" lines="28-29" type="JavaScript" highlights="制作メタデータ参照" -->

<!-- CODE id="ch05-54-api-return" path="ch05-api/server5_4.cjs" lines="30-34" type="JavaScript" highlights="制作メタデータ参照" -->

<!-- CODE id="ch05-54-json-example" type="JSONの記述例" example="true" highlight="none" reason="成功レスポンスの例全体が説明対象。実ファイルのコードではない。" -->

<!-- CODE id="ch05-54-state" path="ch05-basic/src/samples/sample5_4/pages/ProductDetailPage.tsx" lines="14-14" type="TSX" highlight="none" reason="新規学習対象であるstate定義1行全体を掲載するため赤枠不要。" -->

<!-- CODE id="ch05-54-result" path="ch05-basic/src/samples/sample5_4/pages/ProductDetailPage.tsx" lines="22-22" type="TSX" highlight="none" reason="既習のstate更新の1行全体が確認対象。" -->

<!-- CODE id="ch05-54-display" path="ch05-basic/src/samples/sample5_4/pages/ProductDetailPage.tsx" lines="41-52" type="TSX" highlights="制作メタデータ参照" -->

:::: {#page-7 .source-page}

::: {#ch05-summary-title .heading}
章のまとめ
:::

::: {#ch05-summary-slide .slide layout="summary"}
章のまとめ

■ REST APIの開発環境

■ 全件検索機能の実装

■ キーワード検索機能の実装

■ 詳細検索機能の実装
:::

::: {#ch05-summary-par-01 .paragraph}
この章では、データベースから商品情報を検索するREST APIを作成し、Reactと連携して検索機能を実装する方法を学習しました。
:::

::: {#ch05-summary-par-02 .paragraph}
最初に、ExpressとSQLiteを使用したREST APIの開発環境を準備しました。また、DatabaseSyncを使用してデータベースに接続する方法を確認しました。
:::

::: {#ch05-summary-par-03 .paragraph}
続いて、全件検索では、検索条件を指定せず、all()を使用してすべての商品情報を取得しました。
:::

::: {#ch05-summary-par-04 .paragraph}
キーワード検索では、Reactからクエリパラメータで検索条件を送信し、REST API側のreq.queryで受け取りました。検索条件の有無に応じてSQL文を使い分け、all()で検索結果を取得しました。
:::

::: {#ch05-summary-par-05 .paragraph}
詳細検索では、商品番号をパスパラメータとして送信し、REST API側のreq.paramsで受け取りました。複数件の検索結果を配列として取得するall()とは異なり、get()を使用して特定の1件の商品情報を取得しました。
:::

::: {#ch05-summary-par-06 .paragraph}
いずれの検索でも、データベースから取得した検索結果をres.json()で返し、React側ではresponse.dataから取得したデータでstateを更新することで、画面に表示しました。
:::

::: {#ch05-summary-par-07 .paragraph}
次の第6章では、Reactの入力フォームから商品情報をREST APIに送信し、データベースに新しい商品を登録する方法を学習します。
:::

::::
