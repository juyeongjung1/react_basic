const express = require('express')
const { DatabaseSync } = require('node:sqlite')

const app = express()
const db = new DatabaseSync('./db/products.db')

app.get('/api/products', (req, res) => {
  try {
    // ➂ 実装：クエリパラメータkeywordの値を取得し、省略時は空文字列になるように変更してください。
    const keyword = ''
    let rows
    // ➃ 確認：keywordが空文字列の場合に、全件検索を行っていることを確認してください。
    if (keyword === '') {
      const sql = 'SELECT * FROM products ORDER BY id'
      rows = db.prepare(sql).all()
    } else {
      // ➄ 実装：商品名を部分一致で検索する条件を追加してください。検索値はプレースホルダーで指定してください。
      const sql = 'SELECT * FROM products ORDER BY id'
      // ➅ 実装：keywordの前後に%を付けた値をall()の引数に指定してください。
      rows = db.prepare(sql).all()
    }
    // ➆ 確認：全件検索・キーワード検索のどちらでも、検索結果をJSON形式で返していることを確認してください。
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
