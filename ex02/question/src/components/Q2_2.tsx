export default function Q2_2() {
  const material = {
    name: '方眼ノート',
    price: 320,
    imagePath: '/images/notebook.png'
  }

  const quantity = 4
  const amountClass = 'text-primary fw-bold'

  return (
    <main className="container mt-4">
      <h1>教材の注文金額</h1>

      {/* ➀ 実装：画像に src と alt を追加し、material の imagePath と name を順に指定してください。 */}
      <img width={180} />

      {/* ➁ 実装：教材名、単価、注文数の「未設定」を、material の name と price、変数 quantity の値に置き換えてください。 */}
      <p>教材名：未設定</p>
      <p>単価：未設定円</p>
      <p>注文数：未設定冊</p>

      {/* ➂ 実装：小計の「未設定」を、単価と注文数を掛けた結果に置き換えてください。
          ➃ 実装：小計の <p> に className を追加し、amountClass の値を指定してください。 */}
      <p>小計：未設定円</p>
    </main>
  )
}
