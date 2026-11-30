import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import axios from 'axios'

type Product = {
  id: number
  name: string
  price: number
  imagePath: string
}

export default function ProductDetailPage() {
  const { id } = useParams()
  const [product, setProduct] = useState<Product | null>(null)
  const [errorMessage, setErrorMessage] = useState('')

  async function loadProduct(productId: string) {
    setProduct(null)
    setErrorMessage('')
    try {
      const response = await axios.get<Product>(`/api/products/${productId}`)
      setProduct(response.data)
    } catch (error) {
      console.error(error)
      setErrorMessage('商品情報の取得に失敗しました。')
    }
  }

  useEffect(() => {
    if (id !== undefined) {
      loadProduct(id)
    }
  }, [id])

  return (
    <main className="container mt-4">
      <h1>商品詳細</h1>
      {errorMessage !== '' && (
        <p className="alert alert-danger" role="alert">{errorMessage}</p>
      )}
      {product !== null && (
        <div className="card mb-3" style={{ maxWidth: '420px' }}>
          <img src={product.imagePath} alt={product.name}
            className="card-img-top p-3"
            style={{ height: '220px', objectFit: 'contain' }} />
          <div className="card-body">
            <h2 className="h5 card-title">{product.name}</h2>
            <p className="card-text">商品番号：{product.id}</p>
            <p className="card-text">単価：{product.price}円</p>
            {/* ➀ 確認：［編集］のLinkに、表示中の商品の商品番号が指定されていることを確認してください。 */}
            <Link to={`/sample-6-2/products/${product.id}/edit`}
              className="btn btn-primary">
              編集
            </Link>
          </div>
        </div>
      )}
      <Link to="/sample-6-2/products" className="btn btn-secondary">
        商品一覧へ戻る
      </Link>
    </main>
  )
}
