/* 演習 6.3. 登録した社員を削除する　EmployeeRegisterPage.tsx */

import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import axios from 'axios'

export default function EmployeeRegisterPage() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [department, setDepartment] = useState('開発部')
  const [isAtDesk, setIsAtDesk] = useState('1')
  const [extension, setExtension] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  async function handleRegister(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorMessage('')

    const newEmployee = {
      name: name,
      department: department,
      isAtDesk: Number(isAtDesk),
      extension: extension
    }

    try {
      const response = await axios.post('/api/employees', newEmployee)
      alert(`社員を登録しました。社員番号：${response.data.id}`)
      navigate('/exercise-6-3/employees')
    } catch (error) {
      console.error(error)
      setErrorMessage('社員情報の登録に失敗しました。')
    }
  }

  return (
    <main className="container mt-4">
      <h1>社員登録</h1>
      {errorMessage !== '' && (
        <p className="alert alert-danger" role="alert">{errorMessage}</p>
      )}
      <form className="card p-4" style={{ maxWidth: '520px' }} onSubmit={handleRegister}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">氏名</label>
          <input id="name" type="text" className="form-control"
            value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div className="mb-3">
          <label htmlFor="department" className="form-label">部署</label>
          <select id="department" className="form-select"
            value={department} onChange={(e) => setDepartment(e.target.value)}>
            <option value="開発部">開発部</option>
            <option value="総務部">総務部</option>
            <option value="営業部">営業部</option>
          </select>
        </div>
        <div className="mb-3">
          <label htmlFor="isAtDesk" className="form-label">在席状況</label>
          <select id="isAtDesk" className="form-select"
            value={isAtDesk} onChange={(e) => setIsAtDesk(e.target.value)}>
            <option value="1">在席中</option>
            <option value="0">離席中</option>
          </select>
        </div>
        <div className="mb-3">
          <label htmlFor="extension" className="form-label">内線番号（4桁）</label>
          <input id="extension" type="text" className="form-control" inputMode="numeric"
            pattern="[0-9]{4}" maxLength={4} required
            value={extension} onChange={(e) => setExtension(e.target.value)} />
        </div>
        <div className="d-flex justify-content-end gap-2">
          <Link to="/exercise-6-3/employees" className="btn btn-secondary">キャンセル</Link>
          <button type="submit" className="btn btn-primary">登録</button>
        </div>
      </form>
    </main>
  )
}
