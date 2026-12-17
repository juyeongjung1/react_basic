/* 演習 5.4. 選択した社員の詳細を表示する　server5_4.cjs */

const express = require('express')
const { DatabaseSync } = require('node:sqlite')

const app = express()
const db = new DatabaseSync('./db/employees.db')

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

/* f. 詳細検索の受付先の確認（server5_4.cjs）
   2つ目の app.get() の第1引数が '/api/employees/:id' であることを確認してください。
   以降のAPI側の作業は、この詳細検索の処理内で行います。
   解説: 一覧検索と詳細検索ではURLのパスが異なります。:id の位置で社員番号を受け取ります。
 */
app.get('/api/employees/:id', (req, res) => {
  try {
    /* g. パスパラメータの取得（server5_4.cjs）
       定数 id に代入している空文字列 '' を、req.params からパスパラメータ id の値を
       取得する式に置き換えてください。
       解説: Reactが送ったリクエストのパスから、検索対象の社員番号を取り出します。
     */
    const id = req.params.id
    /* h. 社員番号を指定するSQL文の作成（server5_4.cjs）
       定数 sql に代入しているSQL文に、社員番号（id）が指定された値と等しい行だけを取得する
       WHERE 句を追加してください。
       検索値にはプレースホルダー ? を使い、内線番号を含む全列を取得してください。
       解説: 社員番号は主キーなので、条件に一致する社員は最大1名です。
     */
    const sql = 'SELECT * FROM employees WHERE id = ?'
    /* i. 社員1名分の検索結果の取得（server5_4.cjs）
       定数 row に代入している undefined を、手順 h のSQL文を実行して1行を取得
       する処理に置き換えてください。
       db.prepare() に sql を渡し、戻り値の get() に手順 g の社員番号（id）を渡してください。
       解説: get() は該当する1行をオブジェクトで返します。該当する行がなければ undefined を返します。
     */
    const row = db.prepare(sql).get(id)
    /* j. 該当する社員がいない場合の処理の確認（server5_4.cjs）
       検索結果（row）が undefined の場合は、社員が見つからなかったことを伝える応答を返し、
       return で処理を終了していることを確認してください。
       解説: ここで処理を終了すると、後続の res.json() を重ねて実行せずに済みます。
     */
    if (row === undefined) {
      res.status(404).json({ message: '社員が見つかりません。' })
      return
    }
    /* k. 社員1名分の情報の返却（server5_4.cjs）
       手順 j の if 文の後にある res.json() の引数を、
       仮の値 null から手順 i で取得した社員情報（row）に置き換えてください。
       解説: 詳細検索では、1名分のオブジェクトをそのままJSON形式で返します。
     */
    res.json(row)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'データベースの処理に失敗しました。' })
  }
})

app.listen(3001, '127.0.0.1', (error) => {
  if (error) throw error
  console.log('REST API: http://127.0.0.1:3001')
})
