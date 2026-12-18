/* 演習 6.1. 社員を登録する　server6_1.cjs */

const express = require('express')
const { DatabaseSync } = require('node:sqlite')

const app = express()
const db = new DatabaseSync('./db/employees.db')

/* h. JSONデータの受け取りの準備（server6_1.cjs）
   この下に、express.json() の戻り値を app.use() に渡す処理を書いてください。
   解説: リクエストボディに含まれるJSONデータを req.body から取得できるようにします。
 */
app.use(express.json())

app.get('/api/employees', (req, res) => {
  try {
    const keyword = req.query.keyword || ''
    let rows
    if (keyword === '') {
      const sql = 'SELECT id, name, department, isAtDesk FROM employees ORDER BY id'
      rows = db.prepare(sql).all()
    } else {
      const sql = 'SELECT id, name, department, isAtDesk FROM employees WHERE name LIKE ? ORDER BY id'
      rows = db.prepare(sql).all('%' + keyword + '%')
    }
    res.json(rows)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'データベースの処理に失敗しました。' })
  }
})

app.get('/api/employees/:id', (req, res) => {
  try {
    const id = req.params.id
    const sql = 'SELECT * FROM employees WHERE id = ?'
    const row = db.prepare(sql).get(id)
    if (row === undefined) {
      res.status(404).json({ message: '社員が見つかりません。' })
      return
    }
    res.json(row)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'データベースの処理に失敗しました。' })
  }
})

/* i. 登録先の確認（server6_1.cjs）
   app.post() の第1引数に、手順 g と同じパス '/api/employees' が指定されていることを確認してください。
   解説: 一覧の取得と同じパスでも、POSTリクエストは app.post() で受け付けます。
 */
app.post('/api/employees', (req, res) => {
  try {
    /* j. 登録データの取り出し（server6_1.cjs）
       この下にある4つの定数の仮の値を、req.body から各プロパティの値を取り出す式に置き換えてください。
       ?. を使い、それぞれ同名の定数に格納してください。
       詳細は、演習ガイドの演習6.1（手順 f）の登録データの表を参照してください。
       解説: Reactから送ったプロパティ名で各値を取り出します。
             ボディがなければ各値は undefined になります。
     */
    const name = req.body?.name
    const department = req.body?.department
    const isAtDesk = req.body?.isAtDesk
    const extension = req.body?.extension

    if (typeof name !== 'string' || name.trim() === '' ||
        !['開発部', '総務部', '営業部'].includes(department) ||
        (isAtDesk !== 0 && isAtDesk !== 1) ||
        typeof extension !== 'string' || !/^[0-9]{4}$/.test(extension)) {
      res.status(400).json({ message: '入力内容に誤りがあります。' })
      return
    }

    /* k. INSERT文の作成（server6_1.cjs）
       定数 sql に代入している空文字列 '' を、
       employees テーブルに1名分の社員情報を登録するINSERT文に置き換えてください。
       列は name, department, isAtDesk, extension の順に指定し、
       値の部分にはプレースホルダー ? を4つ使ってください。
       解説: id 列を省略すると、SQLiteが社員番号を割り当てます。
     */
    const sql = 'INSERT INTO employees (name, department, isAtDesk, extension) VALUES (?, ?, ?, ?)'
    /* l. INSERT文の実行（server6_1.cjs）
       db.prepare(sql) に続く run() に、手順 j の4つの値を手順 k の列と同じ順に渡してください。
       実行結果は定数 result に格納します。
       解説: run() はデータの変更に使います。
             引数の値が左から順にプレースホルダーに対応します。
     */
    const result = db.prepare(sql).run(name, department, isAtDesk, extension)
    /* m. 自動採番された社員番号の返却（server6_1.cjs）
       res.status(201) に続く json() の引数を変更してください。
       空のオブジェクトに id プロパティを追加し、
       登録時に採番された社員番号（result.lastInsertRowid）を設定してください。
       解説: 登録した社員番号だけをJSON形式で返します。
             201は新しいデータの作成に成功したことを表します。
     */
    res.status(201).json({ id: result.lastInsertRowid })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'データベースの処理に失敗しました。' })
  }
})

app.listen(3001, '127.0.0.1', (error) => {
  if (error) throw error
  console.log('REST API: http://127.0.0.1:3001')
})
