const express = require('express')
const app = express()

const employees = [
  { id: 101, name: '田中 太郎', department: '開発部', isAtDesk: true },
  { id: 102, name: '鈴木 花子', department: '総務部', isAtDesk: false },
  { id: 103, name: '佐藤 健一', department: '営業部', isAtDesk: true },
  { id: 104, name: '伊藤 美咲', department: '開発部', isAtDesk: false }
]

app.get('/api/employees', (req, res) => {
  res.json(employees)
})

app.listen(3000, '127.0.0.1', () => {
  console.log('REST API: http://127.0.0.1:3000')
})
