/* 演習 6.2. 社員情報を更新する　server6_2.cjs */

const express = require('express')
const { DatabaseSync } = require('node:sqlite')

const app = express()
const db = new DatabaseSync('./db/employees.db')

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

app.post('/api/employees', (req, res) => {
  try {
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

    const sql = 'INSERT INTO employees (name, department, isAtDesk, extension) VALUES (?, ?, ?, ?)'
    const result = db.prepare(sql).run(name, department, isAtDesk, extension)
    res.status(201).json({ id: result.lastInsertRowid })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'データベースの処理に失敗しました。' })
  }
})

app.put('/api/employees/:id', (req, res) => {
  try {
    /* j. 更新対象の社員番号の取得（server6_2.cjs）
       app.put() が受け付けるパスは '/api/employees/:id' です。
       定数 id に代入している空文字列 '' を、req.params からパスパラメータ id の値を
       取得する式に置き換えてください。
       解説: URLの :id に対応する値が更新対象の社員番号です。
     */
    const id = req.params.id
    /* k. 変更後の値の確認（server6_2.cjs）
       app.put() 内で、更新データの4項目を req.body から取り出していることを確認してください。
       解説: 登録と同じ4つのプロパティを使います。
             更新対象の社員番号はボディには含めません。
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

    /* l. UPDATE文の作成（server6_2.cjs）
       定数 sql に代入している空文字列 '' を、employees テーブルの
       name, department, isAtDesk, extension をこの順で更新するUPDATE文に置き換えてください。
       WHERE 句で社員番号（id）が一致する1名に限定してください。
       更新する4つの値と検索条件の社員番号には、それぞれ ? を使います。
       解説: WHERE句がないと全社員の情報が書き換わります。
             社員番号そのものは変更しません。
     */
    const sql = 'UPDATE employees SET name = ?, department = ?, isAtDesk = ?, extension = ? WHERE id = ?'
    /* m. UPDATE文の実行（server6_2.cjs）
       db.prepare(sql) に続く run() に、手順 l のプレースホルダーの順に5つの値を渡してください。
       最初の4つは変更後の値、最後の1つは手順 j の社員番号です。
       実行結果は定数 result に格納します。
       解説: 末尾の引数 id がWHERE句のプレースホルダーに対応します。
     */
    const result = db.prepare(sql).run(name, department, isAtDesk, extension, id)
    /* n. 更新対象が見つからない場合の確認（server6_2.cjs）
       更新件数（result.changes）が 0 の場合に、該当する社員が見つからなかったことを示す応答を返し、
       処理を終了していることを確認してください。
       解説: 一致する社員がいなければ404を返し、後続の成功時の処理には進みません。
     */
    if (result.changes === 0) {
      res.status(404).json({ message: '社員が見つかりません。' })
      return
    }
    /* o. 更新完了の応答（server6_2.cjs）
       手順 n の if 文の後にある res.end() を変更してください。
       res.status() で 204 を指定し、続けて end() を引数なしで呼び出してください。
       解説: 204は、処理が成功し、レスポンスボディがないことを表します。
     */
    res.status(204).end()
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'データベースの処理に失敗しました。' })
  }
})

app.listen(3001, '127.0.0.1', (error) => {
  if (error) throw error
  console.log('REST API: http://127.0.0.1:3001')
})
