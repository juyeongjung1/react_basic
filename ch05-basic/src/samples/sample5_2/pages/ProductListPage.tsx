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

  async function loadProducts() {
    try {
      const response = await axios.get<Product[]>('/api/products')
      setProducts(response.data)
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
