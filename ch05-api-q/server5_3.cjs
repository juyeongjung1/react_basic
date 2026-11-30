const express = require('express')
const { DatabaseSync } = require('node:sqlite')

const app = express()
const db = new DatabaseSync('./db/products.db')

// ➀ 確認：GETリクエストを受け付けるURLのパスを確認してください。
app.get('/api/products', (req, res) => {
  try {
    // ➁ 実装：クエリパラメータkeywordの値を取得し、省略時は空文字列になるように変更してください。
    const keyword = ''
    // ➂ 実装：商品名を部分一致で検索する条件を追加してください。検索値はプレースホルダーで指定してください。
    const sql = 'SELECT * FROM products ORDER BY id'
    // ➃ 実装：keywordの前後に%を付けた値をall()の引数に指定してください。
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
