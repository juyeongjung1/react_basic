/* 演習 6.3. 登録した社員を削除する　EmployeeEditPage.tsx */

import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import axios from 'axios'

type EmployeeDetail = {
  id: number
  name: string
  department: string
  isAtDesk: number
  extension: string
}

export default function EmployeeEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [department, setDepartment] = useState('開発部')
  const [isAtDesk, setIsAtDesk] = useState('1')
  const [extension, setExtension] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [loaded, setLoaded] = useState(false)

  async function loadEmployee(employeeId: string) {
    setLoaded(false)
    setErrorMessage('')
    try {
      const response = await axios.get<EmployeeDetail>(`/api/employees/${employeeId}`)
      const employee = response.data
      setName(employee.name)
      setDepartment(employee.department)
      setIsAtDesk(String(employee.isAtDesk))
      setExtension(employee.extension)
      setLoaded(true)
    } catch (error) {
      console.error(error)
      setErrorMessage('社員情報の取得に失敗しました。')
    }
  }

  useEffect(() => {
    if (id !== undefined) {
      loadEmployee(id)
    }
  }, [id])

  async function handleUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (id === undefined || !loaded) return
    setErrorMessage('')

    const updatedEmployee = {
      name: name,
      department: department,
      isAtDesk: Number(isAtDesk),
      extension: extension
    }

    try {
      await axios.put(`/api/employees/${id}`, updatedEmployee)
      alert('社員情報を更新しました。')
      navigate(`/exercise-6-3/employees/${id}`)
    } catch (error) {
      console.error(error)
      setErrorMessage('社員情報の更新に失敗しました。')
    }
  }

  return (
    <main className="container mt-4">
      <h1>社員編集</h1>
      {errorMessage !== '' && (
        <p className="alert alert-danger" role="alert">{errorMessage}</p>
      )}
      {loaded && id !== undefined && (
        <>
          <p>社員番号：{id}</p>
          <form className="card p-4" style={{ maxWidth: '520px' }} onSubmit={handleUpdate}>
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
              <Link to={`/exercise-6-3/employees/${id}`} className="btn btn-secondary">キャンセル</Link>
              <button type="submit" className="btn btn-primary">保存</button>
            </div>
          </form>
        </>
      )}
      {!loaded && <Link to="/exercise-6-3/employees" className="btn btn-secondary">社員一覧へ戻る</Link>}
    </main>
  )
}
