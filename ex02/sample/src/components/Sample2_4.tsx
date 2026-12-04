import { useState } from 'react'

export default function Sample2_4() {
  const [selectedName, setSelectedName] = useState('未選択')

  const selectEmployee = (name: string) => {
    setSelectedName(name)
  }

  const clearSelection = () => {
    setSelectedName('未選択')
  }

  return (
    <main className="container mt-4">
      <h1>社員の選択</h1>
      <p>選択中の社員：{selectedName}</p>

      <table className="table table-bordered w-auto">
        <thead className="table-light">
          <tr>
            <th scope="col">社員番号</th>
            <th scope="col">氏名</th>
            <th scope="col">操作</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>201</td>
            <td>加藤 陽子</td>
            <td>
              <button
                type="button"
                className="btn btn-outline-primary btn-sm"
                aria-label="加藤 陽子を選択"
                onClick={() => selectEmployee('加藤 陽子')}
              >
                選択
              </button>
            </td>
          </tr>
          <tr>
            <td>202</td>
            <td>高橋 健</td>
            <td>
              <button
                type="button"
                className="btn btn-outline-primary btn-sm"
                aria-label="高橋 健を選択"
                onClick={() => selectEmployee('高橋 健')}
              >
                選択
              </button>
            </td>
          </tr>
        </tbody>
      </table>

      <button
        type="button"
        className="btn btn-secondary"
        onClick={clearSelection}
      >
        選択を解除
      </button>
    </main>
  )
}
