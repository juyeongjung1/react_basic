/* 演習 6.3. 登録した社員を削除する　server6_3.cjs */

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
    const id = req.params.id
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

    const sql = 'UPDATE employees SET name = ?, department = ?, isAtDesk = ?, extension = ? WHERE id = ?'
    const result = db.prepare(sql).run(name, department, isAtDesk, extension, id)
    if (result.changes === 0) {
      res.status(404).json({ message: '社員が見つかりません。' })
      return
    }
    res.status(204).end()
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'データベースの処理に失敗しました。' })
  }
})

/* d. 削除先の確認（server6_3.cjs）
   app.delete() の第1引数が '/api/employees/:id' であることを確認してください。
   解説: 詳細検索や更新と同じパスを使います。
         DELETEリクエストが届くと、この処理が実行されます。
 */
app.delete('/api/employees/:id', (req, res) => {
  try {
    /* e. 削除対象の社員番号の取得（server6_3.cjs）
       app.delete() 内の定数 id に代入している空文字列 '' を、
       req.params からパスパラメータ id の値を取得する式に置き換えてください。
       解説: 手順 c でパスに含めた社員番号が、削除条件に使う値です。
     */
    const id = req.params.id
    /* f. DELETE文の作成（server6_3.cjs）
       定数 sql に代入している空文字列 '' を、
       employees テーブルから指定した社員1名だけを削除するDELETE文に置き換えてください。
       必ず WHERE 句で社員番号（id）が一致する行に限定し、社員番号の値には ? を使ってください。
       解説: WHERE句を省略すると全行が削除されます。
             社員番号は主キーなので、一致する行は最大1行です。
     */
    const sql = 'DELETE FROM employees WHERE id = ?'
    /* g. DELETE文の実行（server6_3.cjs）
       db.prepare(sql) に続く run() の引数に、手順 e で取得した社員番号（id）を指定してください。
       実行結果は定数 result に格納します。
       解説: run() に渡した社員番号がWHERE句のプレースホルダーに対応します。
     */
    const result = db.prepare(sql).run(id)
    /* h. 削除件数が0件の場合の確認（server6_3.cjs）
       削除件数（result.changes）が 0 の場合は、該当する社員が見つからなかったことを示す応答を返し、
       処理を終了していることを確認してください。
       解説: 既に削除された社員の番号を指定した場合も、削除件数は0件です。
     */
    if (result.changes === 0) {
      res.status(404).json({ message: '社員が見つかりません。' })
      return
    }
    /* i. 削除完了時の応答の確認（server6_3.cjs）
       削除に成功すると、res.status(204).end() で応答を返していることを確認してください。
       解説: 削除した社員のデータを返す必要がないため、更新時と同じ204を返します。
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
