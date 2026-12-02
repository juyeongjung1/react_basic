export default function Q2_6() {
  // ➀ 確認：materials 配列に4件の教材データがあることを確認してください。
  const materials = [
    { id: 401, name: '方眼ノート', stock: 8 },
    { id: 402, name: 'レポート用紙', stock: 12 },
    { id: 403, name: 'クリアファイル', stock: 5 },
    { id: 404, name: 'インデックス', stock: 3 }
  ]

  return (
    <main className="container mt-4">
      <h1>教材の在庫一覧</h1>
      <table className="table table-bordered w-auto">
        {/* ➁ 確認：表の見出しが「教材番号」「教材名」「在庫数」の順であることを確認してください。 */}
        <thead className="table-light">
          <tr>
            <th>教材番号</th>
            <th>教材名</th>
            <th>在庫数</th>
          </tr>
        </thead>
        <tbody>
          {/* ➂ 実装：materials を map() で繰り返し、1件につき <tr> を1行作ってください。
              1件分の変数名は material とします。
              ➃ 実装：その <tr> の key に material.id を指定してください。 */}
          <tr>
            {/* ➄ 実装：各セルの「未設定」を、material の id、name、stock の値に置き換えてください。 */}
            <td>未設定</td>
            <td>未設定</td>
            <td>未設定点</td>
          </tr>
        </tbody>
      </table>
    </main>
  )
}
