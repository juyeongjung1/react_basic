import { Link, useParams } from 'react-router'

export default function ProductDetailPage() {
  const { id } = useParams()

  // 実際の開発では、idを使ってREST APIから商品情報を取得する。

  return (
    <main className="container mt-4">
      <h1>商品詳細</h1>
      <p>商品番号：{id}</p>
      <p className="alert alert-info">
        詳細検索機能は5.4節で学習します。
      </p>
      <Link to="/sample-5-2/products" className="btn btn-secondary">
        商品一覧へ戻る
      </Link>
    </main>
  )
}
