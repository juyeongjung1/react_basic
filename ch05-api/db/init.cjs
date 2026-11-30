const { closeSync, openSync, readFileSync, rmSync } = require('node:fs')
const { join } = require('node:path')
const { DatabaseSync } = require('node:sqlite')

const dbPath = join(__dirname, 'products.db')
const sqlPath = join(__dirname, 'products.sql')

let file
try {
  file = openSync(dbPath, 'wx')
} catch (error) {
  if (error.code !== 'EEXIST') throw error
}

if (file === undefined) {
  console.log('既に products.db が存在します。データベースは変更しません。')
} else {
  let db
  try {
    closeSync(file)
    const sql = readFileSync(sqlPath, 'utf8')
    db = new DatabaseSync(dbPath)
    db.exec('BEGIN')
    db.exec(sql)
    db.exec('COMMIT')
    console.log('products.db を作成しました。')
  } catch (error) {
    db?.close()
    rmSync(dbPath, { force: true })
    throw error
  }
  db.close()
}
