const express = require('express')
const { DatabaseSync } = require('node:sqlite')

const app = express()
const db = new DatabaseSync('./db/products.db')

app.get('/api/products', (req, res) => {
  try {
    const keyword = req.query.keyword || ''
    let rows
    if (keyword === '') {
      const sql = 'SELECT * FROM products ORDER BY id'
      rows = db.prepare(sql).all()
    } else {
      const sql = 'SELECT * FROM products WHERE name LIKE ? ORDER BY id'
      rows = db.prepare(sql).all('%' + keyword + '%')
    }
    res.json(rows)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'データベースの処理に失敗しました。' })
  }
})

app.get('/api/products/:id', (req, res) => {
  try {
    // ➄ 実装：パスパラメータidの値を取得する処理に変更してください。
    const id = ''
    // ➅ 実装：商品番号で1件を検索する条件を追加してください。検索値にはプレースホルダーを使用してください。
    const sql = 'SELECT * FROM products'
    // ➆ 実装：undefinedを、商品番号を指定して1件の検索結果を取得する処理に変更してください。
    const row = undefined
    // ➇ 確認：商品が存在しない場合の404と、存在する場合のJSONの返却処理を確認してください。
    if (row === undefined) {
      res.status(404).json({ message: '商品が見つかりません。' })
      return
    }
    res.json(row)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'データベースの処理に失敗しました。' })
  }
})

app.listen(3000, '127.0.0.1', (error) => {
  if (error) throw error
  console.log('REST API: http://127.0.0.1:3000')
})
