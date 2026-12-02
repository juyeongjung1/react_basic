export default function Sample2_6() {
  const materials = [
    { id: 301, name: '実習ノート', stock: 20 },
    { id: 302, name: '教材ファイル', stock: 10 },
    { id: 303, name: '方眼用紙', stock: 15 }
  ]

  return (
    <main className="container mt-4">
      <h1>教材の在庫一覧</h1>
      <table className="table table-bordered w-auto">
        <thead className="table-light">
          <tr>
            <th>教材番号</th>
            <th>教材名</th>
            <th>在庫数</th>
          </tr>
        </thead>
        <tbody>
          {materials.map((material) => (
            <tr key={material.id}>
              <td>{material.id}</td>
              <td>{material.name}</td>
              <td>{material.stock}点</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  )
}
