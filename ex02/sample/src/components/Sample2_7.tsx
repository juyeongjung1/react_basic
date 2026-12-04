import { useState } from 'react'

export default function Sample2_7() {
  const [name, setName] = useState('')
  const [department, setDepartment] = useState('未設定')
  const [hasReactExperience, setHasReactExperience] = useState(false)

  const clearForm = () => {
    setName('')
    setDepartment('未設定')
    setHasReactExperience(false)
  }

  return (
    <main className="container mt-4">
      <h1>社員登録</h1>

      <div className="mb-3">
        <label htmlFor="employeeName" className="form-label">氏名</label>
        <input
          id="employeeName"
          type="text"
          className="form-control"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </div>

      <div className="mb-3">
        <label htmlFor="department" className="form-label">部署</label>
        <select
          id="department"
          className="form-select"
          value={department}
          onChange={(event) => setDepartment(event.target.value)}
        >
          <option value="未設定">未設定</option>
          <option value="営業部">営業部</option>
          <option value="開発部">開発部</option>
          <option value="総務部">総務部</option>
        </select>
      </div>

      <div className="form-check mb-3">
        <input
          id="hasReactExperience"
          type="checkbox"
          className="form-check-input"
          checked={hasReactExperience}
          onChange={(event) => setHasReactExperience(event.target.checked)}
        />
        <label htmlFor="hasReactExperience" className="form-check-label">Reactの経験あり</label>
      </div>

      <button type="button" className="btn btn-secondary mb-3" onClick={clearForm}>
        入力をクリア
      </button>

      <h2 className="h5">入力内容の確認</h2>
      <p>氏名：{name || '未入力'}</p>
      <p>部署：{department}</p>
      <p>Reactの経験：{hasReactExperience ? 'あり' : 'なし'}</p>
    </main>
  )
}
