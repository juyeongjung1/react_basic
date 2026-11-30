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

  // ➄ 確認：画面の表示時に呼び出される非同期関数を確認してください。
  async function loadProducts() {
    try {
      const response = await axios.get<Product[]>('/api/products')
      // ➅ 実装：次のコンソールへの出力を、取得したデータでstateを更新する処理に変更してください。
      console.log(response.data)
    } catch (error) {
      console.error(error)
      setErrorMessage('商品情報の取得に失敗しました。')
    }
  }

  useEffect(() => {
    loadProducts()
  }, [])

  return (
    <main className="container mt-4">
      <h1>商品一覧</h1>
      <Link to="/sample-5-2/products/new" className="btn btn-primary mb-3">
        商品登録
      </Link>
      {errorMessage !== '' && (
        <p className="alert alert-danger" role="alert">{errorMessage}</p>
      )}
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
