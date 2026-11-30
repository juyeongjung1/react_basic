import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import axios from 'axios'

type Product = {
  id: number
  name: string
  price: number
  imagePath: string
}

export default function ProductEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [imagePath, setImagePath] = useState('/images/products/notebook.svg')
  const [errorMessage, setErrorMessage] = useState('')
  const [loaded, setLoaded] = useState(false)

  async function loadProduct(productId: string) {
    setLoaded(false)
    setErrorMessage('')
    try {
      const response = await axios.get<Product>(`/api/products/${productId}`)
      const product = response.data
      setName(product.name)
      setPrice(String(product.price))
      setImagePath(product.imagePath)
      setLoaded(true)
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

  async function handleUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (id === undefined || !loaded) return
    setErrorMessage('')

    const updatedProduct = {
      name: name,
      price: Number(price),
      imagePath: imagePath
    }

    if (updatedProduct.name === '' ||
        !Number.isSafeInteger(updatedProduct.price) || updatedProduct.price <= 0) {
      setErrorMessage('商品名と正しい単価を入力してください。')
      return
    }

    try {
      await axios.put(`/api/products/${id}`, updatedProduct)
      alert('商品情報を更新しました。')
      navigate(`/sample-6-2/products/${id}`)
    } catch (error) {
      console.error(error)
      setErrorMessage('商品更新に失敗しました。')
    }
  }

  return (
    <main className="container mt-4">
      <h1>商品編集</h1>
      {errorMessage !== '' && (
        <p className="alert alert-danger" role="alert">{errorMessage}</p>
      )}
      {loaded && id !== undefined && (
        <>
          <p>商品番号：{id}</p>
          <form className="card p-4" style={{ maxWidth: '520px' }}
            onSubmit={handleUpdate}>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">商品名</label>
              <input id="name" type="text" className="form-control"
                value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className="mb-3">
              <label htmlFor="price" className="form-label">単価（円）</label>
              <input id="price" type="number" className="form-control"
                value={price} onChange={(e) => setPrice(e.target.value)}
                min={1} step={1} required />
            </div>
            <div className="mb-3">
              <label htmlFor="imagePath" className="form-label">商品画像</label>
              <select id="imagePath" className="form-select"
                value={imagePath} onChange={(e) => setImagePath(e.target.value)}>
                <option value="/images/products/notebook.svg">ノート</option>
                <option value="/images/products/ballpoint-pen.svg">ボールペン</option>
                <option value="/images/products/eraser.svg">消しゴム</option>
                <option value="/images/products/file-folder.svg">ファイル</option>
                <option value="/images/products/paper-clips.svg">クリップ</option>
                <option value="/images/products/sticky-notes.svg">付箋</option>
              </select>
            </div>
            <div className="d-flex justify-content-end gap-2">
              <Link to={`/sample-6-2/products/${id}`} className="btn btn-secondary">
                キャンセル
              </Link>
              <button type="submit" className="btn btn-primary">保存</button>
            </div>
          </form>
        </>
      )}
      {!loaded && (
        <Link to="/sample-6-2/products" className="btn btn-secondary">
          商品一覧へ戻る
        </Link>
      )}
    </main>
  )
}
