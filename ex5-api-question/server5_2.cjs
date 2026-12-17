/* 演習 5.2. 社員を全件検索する　server5_2.cjs */

const express = require('express')
const { DatabaseSync } = require('node:sqlite')

const app = express()
const db = new DatabaseSync('./db/employees.db')

/* c. リクエストを受け付けるパスの確認（server5_2.cjs）
   app.get() の第1引数が、手順 b の送信先と同じ '/api/employees' であることを確認してください。
 */
app.get('/api/employees', (req, res) => {
  try {
    /* d. 全件を検索するSQL文の作成（server5_2.cjs）
       定数 sql に代入している空文字列 '' を、employees テーブルから全社員の社員番号（id）、
       氏名（name）、部署（department）、在席状況（isAtDesk）の4列を取得するSQL文に置き換えてください。
       ORDER BY を使って社員番号の昇順に並べてください。
       内線番号は詳細画面で取得します。
     */
    const sql = ''
    /* e. 検索結果の取得（server5_2.cjs）
       定数 rows に代入している空配列 [] を、手順 d のSQL文を実行して全行を取得
       する処理に置き換えてください。
       db.prepare() に sql を渡し、戻り値の all() を引数なしで呼び出してください。
     */
    const rows = []
    /* f. 検索結果の返却（server5_2.cjs）
       res.json() の引数の空配列 [] を、手順 e で取得した社員情報の配列（rows）に置き換えてください。
     */
    res.json([])
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'データベースの処理に失敗しました。' })
  }
})

app.listen(3001, '127.0.0.1', (error) => {
  if (error) throw error
  console.log('REST API: http://127.0.0.1:3001')
})
