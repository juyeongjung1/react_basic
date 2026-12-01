import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import axios from 'axios'

type Product = {
  id: number
  name: string
  price: number
  imagePath: string
}

export default function ProductDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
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

  async function handleDelete(productId: number) {
    // ➁ 確認：確認ダイアログでキャンセルを選択した場合に、returnで削除処理を中止することを確認してください。
    if (!window.confirm('この商品を削除してもよろしいですか？')) {
      return
    }

    setErrorMessage('')
    try {
      // ➂ 実装：axios.delete()のURLに、削除対象の商品番号をパスパラメータとして指定してください。
      await axios.delete('/api/products')
      alert('商品を削除しました。')
      // ➇ 実装：削除成功後に商品一覧画面へ移動するように、次の出力処理を変更してください。
      console.log('商品一覧への移動')
    } catch (error) {
      console.error(error)
      setErrorMessage('商品削除に失敗しました。')
    }
  }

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
            <Link to={`/sample-6-3/products/${product.id}/edit`}
              className="btn btn-primary">
              編集
            </Link>
            {/* ➀ 実装：［削除］をクリックしたときに、表示中の商品番号をhandleDelete()の引数に渡すようにonClickを変更してください。 */}
            <button type="button" className="btn btn-danger ms-2"
              onClick={() => console.log('削除ボタン')}>
              削除
            </button>
          </div>
        </div>
      )}
      <Link to="/sample-6-3/products" className="btn btn-secondary">
        商品一覧へ戻る
      </Link>
    </main>
  )
}
