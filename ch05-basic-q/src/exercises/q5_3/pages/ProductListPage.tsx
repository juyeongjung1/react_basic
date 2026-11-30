import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import axios from 'axios'
import ProductCard from '../components/ProductCard'

type Product = {
  id: number
  name: string
  price: number
  imagePath: string
}

export default function ProductListPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [errorMessage, setErrorMessage] = useState('')
  const [keyword, setKeyword] = useState('')

  async function loadProducts(searchKeyword: string) {
    setErrorMessage('')
    try {
      const response = await axios.get<Product[]>('/api/products', {
        // ➁ 実装：クエリパラメータkeywordの値に、関数の引数を指定してください。
        params: { keyword: '' }
      })
      // ➇ 確認：REST APIから受け取った検索結果でproductsのstateを更新していることを確認してください。
      setProducts(response.data)
    } catch (error) {
      console.error(error)
      setProducts([])
      setErrorMessage('商品情報の取得に失敗しました。')
    }
  }

  useEffect(() => {
    loadProducts('')
  }, [])

  return (
    <main className="container mt-4">
      <h1>商品一覧</h1>
      <Link to="/sample-5-3/products/new" className="btn btn-primary mb-3">
        商品登録
      </Link>
      <div className="d-flex gap-2 align-items-center mb-3">
        <label htmlFor="keyword" className="text-nowrap">商品名</label>
        <input id="keyword" type="text" className="form-control w-auto"
          value={keyword} onChange={(e) => setKeyword(e.target.value)} />
        {/* ➀ 実装：検索ボタンのクリック時に、入力されたキーワードをloadProducts()に渡すように変更してください。 */}
        <button type="button" className="btn btn-primary"
          onClick={() => loadProducts('')}>
          検索
        </button>
      </div>
      {errorMessage !== '' && (
        <p className="alert alert-danger" role="alert">{errorMessage}</p>
      )}
      <p>表示件数：{products.length}件</p>
      <div className="row g-3">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            name={product.name}
            price={product.price}
            imagePath={product.imagePath}
          />
        ))}
      </div>
    </main>
  )
}
