/* 演習 5.3. 氏名の一部で社員を検索する　server5_3.cjs */

const express = require('express')
const { DatabaseSync } = require('node:sqlite')

const app = express()
const db = new DatabaseSync('./db/employees.db')

app.get('/api/employees', (req, res) => {
  try {
    /* d. キーワードの受け取り（server5_3.cjs）
       定数 keyword に代入している空文字列 '' を、req.query からクエリパラメータ keyword の値を
       取得する式に置き換えてください。
       || を使い、キーワードが指定されていない場合は空文字列 '' を使ってください。
     */
    const keyword = ''
    let rows
    /* e. 全件を検索する条件の確認（server5_3.cjs）
       keyword が空文字列 '' の場合に、演習5.2と同じ全件検索を行うことを確認してください。
     */
    if (keyword === '') {
      const sql = 'SELECT id, name, department, isAtDesk FROM employees ORDER BY id'
      rows = db.prepare(sql).all()
    } else {
      /* f. 氏名で絞り込むSQL文の作成（server5_3.cjs）
         else ブロック内のSQL文に、氏名（name）がキーワードを含む行を検索する条件を追加してください。
         ORDER BY の前に WHERE 句を追加し、LIKE とプレースホルダー ? を使ってください。
         取得する列と並び順は変えません。
       */
      const sql = 'SELECT id, name, department, isAtDesk FROM employees ORDER BY id'
      /* g. 部分一致での検索（server5_3.cjs）
         else ブロック内の all() の引数に、キーワード（keyword）の前後に文字列 '%' を付けた
         値を指定してください。
         検索結果は既存の変数 rows に代入します。
       */
      rows = db.prepare(sql).all()
    }
    /* h. 検索結果の返却の確認（server5_3.cjs）
       どちらの分岐でも、検索結果を格納した配列（rows）を分岐の後で
       res.json() に渡していることを確認してください。
     */
    res.json(rows)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'データベースの処理に失敗しました。' })
  }
})

app.listen(3001, '127.0.0.1', (error) => {
  if (error) throw error
  console.log('REST API: http://127.0.0.1:3001')
})
