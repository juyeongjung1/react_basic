/* 演習 5.1. 社員データベースに接続する　server.cjs */

/* a. Expressの読み込み（server.cjs）
   コメント a の直後で、require() を使ってパッケージ 'express' を読み込み、
   戻り値を定数 express に格納してください。
 */

/* b. DatabaseSyncの読み込み（server.cjs）
   コメント b の直後で、require() を使ってNode.jsの標準モジュール 'node:sqlite' を読み込んでください。
   分割代入を使い、データベースを操作するクラス（DatabaseSync）を同名の定数として取り出してください。
 */

/* c. アプリケーションの作成（server.cjs）
   コメント c の直後で、手順 a で読み込んだ関数（express）を引数なしで呼び出し、
   戻り値を定数 app に格納してください。
 */

/* d. 社員データベースへの接続（server.cjs）
   コメント d の直後で、new を使って DatabaseSync のインスタンスを作成し、定数 db に格納してください。
   第1引数には、社員情報を保存したファイルのパス './db/employees.db' を指定してください。
 */

/* e. サーバーの起動設定（server.cjs）
   コメント e の下で、app.listen() を囲むブロックコメントの開始行と終了行だけを削除してください。
   ポート番号 3001 とホスト名 '127.0.0.1' はそのまま使います。
 */
/*
app.listen(3001, '127.0.0.1', (error) => {
  if (error) throw error
  console.log('REST API: http://127.0.0.1:3001')
})
*/
