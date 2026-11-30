const express = require('express')
const { DatabaseSync } = require('node:sqlite')

const app = express()
const db = new DatabaseSync('./db/products.db')
// ➂ 確認：JSON形式のリクエストボディを解析する設定を確認してください。
app.use(express.json())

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
    const id = req.params.id
    const sql = 'SELECT * FROM products WHERE id = ?'
    const row = db.prepare(sql).get(id)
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

app.post('/api/products', (req, res) => {
  try {
    // ➃ 実装：リクエストボディから商品名・単価・商品画像のパスを取得してください。
    const name = ''
    const price = 0
    const imagePath = ''

    if (typeof name !== 'string' || name.trim() === '' ||
        !Number.isSafeInteger(price) || price <= 0 ||
        typeof imagePath !== 'string' || imagePath.trim() === '') {
      res.status(400).json({ message: '登録データに誤りがあります。' })
      return
    }

    // ➄ 実装：3つの列にデータを登録するINSERT文を、プレースホルダーを使用して指定してください。
    const sql = ''
    // ➅ 実装：run()の引数に、INSERT文のプレースホルダーに対応する3つの値を順に指定してください。
    const result = db.prepare(sql).run()
    // ➆ 確認：登録成功時にHTTP 201と自動採番された商品番号を返していることを確認してください。
    res.status(201).json({ id: result.lastInsertRowid })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'データベースの処理に失敗しました。' })
  }
})

app.listen(3000, '127.0.0.1', (error) => {
  if (error) throw error
  console.log('REST API: http://127.0.0.1:3000')
})
