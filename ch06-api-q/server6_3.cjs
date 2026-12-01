const express = require('express')
const { DatabaseSync } = require('node:sqlite')

const app = express()
const db = new DatabaseSync('./db/products.db')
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
    const name = req.body?.name
    const price = req.body?.price
    const imagePath = req.body?.imagePath

    if (typeof name !== 'string' || name === '' ||
        !Number.isSafeInteger(price) || price <= 0 ||
        typeof imagePath !== 'string' || imagePath === '') {
      res.status(400).json({ message: '登録データに誤りがあります。' })
      return
    }

    const sql = 'INSERT INTO products (name, price, imagePath) VALUES (?, ?, ?)'
    const result = db.prepare(sql).run(name, price, imagePath)
    res.status(201).json({ id: result.lastInsertRowid })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'データベースの処理に失敗しました。' })
  }
})

app.put('/api/products/:id', (req, res) => {
  try {
    const id = req.params.id
    const name = req.body?.name
    const price = req.body?.price
    const imagePath = req.body?.imagePath

    if (typeof name !== 'string' || name === '' ||
        !Number.isSafeInteger(price) || price <= 0 ||
        typeof imagePath !== 'string' || imagePath === '') {
      res.status(400).json({ message: '更新データに誤りがあります。' })
      return
    }

    const sql = 'UPDATE products SET name = ?, price = ?, imagePath = ? WHERE id = ?'
    const result = db.prepare(sql).run(name, price, imagePath, id)
    if (result.changes === 0) {
      res.status(404).json({ message: '商品が見つかりません。' })
      return
    }
    res.status(204).end()
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'データベースの処理に失敗しました。' })
  }
})

app.delete('/api/products/:id', (req, res) => {
  try {
    // ➃ 実装：パスパラメータから削除対象の商品番号を取得してください。
    const id = ''
    // ➄ 実装：商品番号で削除対象を限定するDELETE文を、プレースホルダーを使用して指定してください。
    const sql = ''
    // ➅ 実装：run()の引数にプレースホルダーに対応する商品番号を指定してください。
    const result = db.prepare(sql).run()
    // ➆ 確認：削除件数が0件の場合は404、成功時はHTTP 204を返すことを確認してください。
    if (result.changes === 0) {
      res.status(404).json({ message: '商品が見つかりません。' })
      return
    }
    res.status(204).end()
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'データベースの処理に失敗しました。' })
  }
})

app.listen(3000, '127.0.0.1', (error) => {
  if (error) throw error
  console.log('REST API: http://127.0.0.1:3000')
})
