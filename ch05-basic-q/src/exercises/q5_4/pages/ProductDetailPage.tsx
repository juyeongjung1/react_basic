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
  // ➁ 確認：画面のURLから商品番号を取得していることを確認してください。
  const { id } = useParams()
  const [product, setProduct] = useState<Product | null>(null)
  const [errorMessage, setErrorMessage] = useState('')

  async function loadProduct(productId: string) {
    setProduct(null)
    setErrorMessage('')
    try {
      // ➃ 実装：取得する商品番号をAPIのURLのパスに指定するように変更してください。
      const response = await axios.get<Product>('/api/products/0')
      // ➈ 実装：次のコンソールへの出力を、取得した商品情報でstateを更新する処理に変更してください。
      console.log(response.data)
    } catch (error) {
      console.error(error)
      setErrorMessage('商品情報の取得に失敗しました。')
    }
  }

  // ➂ 確認：画面表示時や商品番号の変更時に検索関数を呼び出していることを確認してください。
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
      {/* ➉ 確認：商品情報が取得できた場合に、その情報を画面に表示する処理を確認してください。 */}
      {product !== null && (
        <div className="card mb-3" style={{ maxWidth: '420px' }}>
          <img src={product.imagePath} alt={product.name}
            className="card-img-top p-3"
            style={{ height: '220px', objectFit: 'contain' }} />
          <div className="card-body">
            <h2 className="h5 card-title">{product.name}</h2>
            <p className="card-text">商品番号：{product.id}</p>
            <p className="card-text">単価：{product.price}円</p>
          </div>
        </div>
      )}
      <Link to="/sample-5-4/products" className="btn btn-secondary">
        商品一覧へ戻る
      </Link>
    </main>
  )
}
