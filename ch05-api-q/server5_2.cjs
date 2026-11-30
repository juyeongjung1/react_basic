const express = require('express')
const { DatabaseSync } = require('node:sqlite')

const app = express()
const db = new DatabaseSync('./db/products.db')

// ➀ 確認：GETリクエストを受け付けるURLのパスを確認してください。
app.get('/api/products', (req, res) => {
  try {
    // ➁ 実装：productsテーブルから全件を商品番号順に検索するSQL文を指定してください。
    const sql = ''
    // ➂ 実装：次の空配列を、SQL文を実行して検索結果を取得する処理に変更してください。
    const rows = []
    // ➃ 実装：検索結果をJSON形式で返すように引数を変更してください。
    res.json([])
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'データベースの処理に失敗しました。' })
  }
})

app.listen(3000, '127.0.0.1', (error) => {
  if (error) throw error
  console.log('REST API: http://127.0.0.1:3000')
})
