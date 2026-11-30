:::: {#page-1 .source-page}

::: {#ch05-number .paragraph}
5
:::

::: {#ch05-title .heading}
第5章 REST APIとデータベース連携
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
この章では、REST APIを作成する側の実装を学習します。Node.jsとExpressを使用して、データベースから商品情報を取得し、Reactに返す処理を実装します。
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

なお、今回配布しているプロジェクトには、上記の設定やデータベースの準備に必要なファイルが用意されています。研修中に新しくプロジェクトを作成する必要はありません。
:::

::: {#ch05-51-prepare-database .step keep-next="1"}
**② SQLiteデータベースの準備**
:::

::: {#ch05-51-par-07 .paragraph}
SQLiteでは、データをファイルに保存できます。専用のデータベースサーバーを別途起動する必要はありません。
:::

::: {#ch05-51-par-08 .paragraph}
今回使用するNode.js 24系には、SQLiteを操作するための `node:sqlite` という標準モジュールが用意されています。そのため、SQLiteとの連携に使用する追加のnpmパッケージをインストールする必要はありません。
:::

::: {#ch05-51-par-09 .paragraph}
今回の商品管理システムでは、`db/products.db` というデータベースファイルに、productsテーブルを作成します。
:::

::: {#ch05-51-par-10 .paragraph}
productsテーブルは、次のSQL文で作成します。第3章・第4章で使用した商品データと同じ項目を定義します。
:::

::: {#ch05-51-create-table .code code-label="SQL" filename="ch05-api/db/products.sql" start-line="1"}
```sql
CREATE TABLE products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  price INTEGER NOT NULL,
  imagePath TEXT NOT NULL
);
```
:::

::: {#ch05-51-par-11 .paragraph}
SQLiteでは、整数を扱う型としてINTEGER、文字列を扱う型としてTEXTを使用します。idは主キーとし、新しい商品を登録する際に商品番号を自動採番できるようAUTOINCREMENTを指定しています。
:::

::: {#ch05-51-par-12 .paragraph}
続いて、次のSQL文を使用して、商品データを登録します。
:::

::: {#ch05-51-insert .code code-label="SQL" filename="ch05-api/db/products.sql" start-line="8"}
```sql
INSERT INTO products (id, name, price, imagePath) VALUES
  (101, 'ノート', 250, '/images/products/notebook.svg'),
  (102, 'ボールペン', 120, '/images/products/ballpoint-pen.svg'),
  (103, '消しゴム', 100, '/images/products/eraser.svg'),
  (104, 'ファイル', 600, '/images/products/file-folder.svg'),
  (105, 'クリップ', 180, '/images/products/paper-clips.svg'),
  (106, '付箋', 240, '/images/products/sticky-notes.svg');
```
:::

::: {#ch05-51-par-13 .paragraph}
これらのSQL文は `db/products.sql` に用意されています。配布プロジェクトで次のコマンドを実行してください。
:::

::: {#ch05-51-init-db .code code-label="コンソールの記述例" example="true"}
```powershell
npm run init-db
```
:::

::: {#ch05-51-par-14 .paragraph}
このコマンドは、配布プロジェクトに用意された初期化用のプログラムを実行し、products.dbが存在しない場合にテーブルの作成と初期データの登録を行います。既にproducts.dbが存在する場合は、データベースを作成し直しません。
:::

::: {#ch05-51-par-15 .paragraph}
※ npm run init-dbは、本研修の配布プロジェクトに用意したコマンドです。Node.jsの標準コマンドではありません。
:::

::: {#ch05-51-par-16 .paragraph}
※ Node.js 24系のバージョンによっては、node:sqliteの利用時に実験的な機能であることを示す警告が表示される場合があります。警告のみで処理が正常に完了していれば、データベースを使用できます。
:::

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
require()は、Node.jsで別のモジュールを読み込むための関数です。今回のAPI側では、第4章の練習用REST APIと同様に、拡張子が.cjsのファイルでrequire()を使用します。React側のTSXファイルは、これまでどおりimportを使用します。
:::

::: {#ch05-51-par-21 .paragraph}
1行目でExpressを読み込み、4行目でExpressを使用するためのオブジェクトappを作成しています。今後、appを使用して、各URLへのリクエストを受け付ける処理を定義します。
:::

::: {#ch05-51-par-22 .paragraph}
2行目では、node:sqliteからDatabaseSyncを読み込んでいます。5行目でproducts.dbを開き、データベースとの接続を表すオブジェクトdbを作成します。次の節以降では、このdbを使用してSQL文を実行します。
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

● node:sqliteのDatabaseSyncを使用して、SQLiteのデータベースファイルを開くことができる。

● app.listen()でREST APIサーバーの起動を設定できる。
:::

::::

<!-- CODE id="ch05-51-install" type="コンソールの記述例" example="true" highlight="none" reason="コマンド全体が操作対象" -->

<!-- CODE id="ch05-51-npm-init" type="コンソールの記述例" example="true" highlight="none" reason="コマンド全体が操作対象" -->

<!-- CODE id="ch05-51-express-install" type="コンソールの記述例" example="true" highlight="none" reason="コマンド全体が操作対象" -->

<!-- CODE id="ch05-51-scripts" type="JSONの記述例" example="true" highlight="none" reason="scripts内の追加項目全体が説明対象。通常の新規プロジェクトでの記述例であり、配布版のpackage.json全体ではない。" -->

<!-- CODE id="ch05-51-create-table" path="ch05-api/db/products.sql" lines="1-6" type="SQL" highlight="none" reason="テーブル定義全体が説明対象" -->

<!-- CODE id="ch05-51-insert" path="ch05-api/db/products.sql" lines="8-14" type="SQL" highlight="none" reason="初期データのINSERT文全体が説明対象。参照用のSQLであり、受講者は記述しない。" -->

<!-- CODE id="ch05-51-init-db" type="コンソールの記述例" example="true" highlight="none" reason="コマンド全体が操作対象" -->

<!-- CODE id="ch05-51-server-full" path="ch05-api/server.cjs" lines="1-10" type="JavaScript" highlights="制作メタデータA参照" -->

<!-- CODE id="ch05-51-modules" path="ch05-api/server.cjs" lines="1-5" type="JavaScript" highlights="制作メタデータB参照" -->

<!-- CODE id="ch05-51-listen" path="ch05-api/server.cjs" lines="7-10" type="JavaScript" highlights="制作メタデータC参照" -->
