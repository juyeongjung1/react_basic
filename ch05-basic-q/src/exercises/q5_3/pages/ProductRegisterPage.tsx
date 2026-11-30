import { Link, useNavigate } from 'react-router'

export default function ProductRegisterPage() {
  const navigate = useNavigate()

  function handleRegister() {
    // 実際の開発では、REST APIで商品を登録し、成功を確認する。
    navigate('/sample-5-3/products')
  }

  return (
    <main className="container mt-4">
      <h1>商品登録</h1>
      <p className="alert alert-info">
        登録処理は第6章で学習します。
      </p>
      <div className="d-flex gap-2">
        <button type="button" className="btn btn-primary"
                onClick={handleRegister}>
          登録
        </button>
        <Link to="/sample-5-3/products" className="btn btn-secondary">
          キャンセル
        </Link>
      </div>
    </main>
  )
}
