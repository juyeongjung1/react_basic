/* 演習 5.1. 社員データベースに接続する　server.cjs */

/* a. Expressの読み込み（server.cjs）
   この下に、require() で 'express' を読み込み、戻り値を定数 express に格納する文を書いてください。
 */

/* b. DatabaseSyncの読み込み（server.cjs）
   この下に、require() でNode.jsの標準モジュール 'node:sqlite' を読み込む文を書いてください。
   分割代入を使い、データベースを操作するクラス（DatabaseSync）を同名の定数として取り出してください。
 */

/* c. アプリケーションの作成（server.cjs）
   この下に定数 app を定義し、手順 a の関数（express）を引数なしで呼び出した結果を格納してください。
 */

/* d. 社員データベースへの接続（server.cjs）
   この下に定数 db を定義し、new で作成した DatabaseSync のインスタンスを格納してください。
   第1引数には、社員情報を保存したファイルのパス './db/employees.db' を指定してください。
 */

/* e. サーバーの起動設定（server.cjs）
   この下にある app.listen() を囲むブロックコメントの開始行と終了行だけを削除してください。
   ポート番号 3001 とホスト名 '127.0.0.1' はそのまま使います。
 */
/*
app.listen(3001, '127.0.0.1', (error) => {
  if (error) throw error
  console.log('REST API: http://127.0.0.1:3001')
})
*/
