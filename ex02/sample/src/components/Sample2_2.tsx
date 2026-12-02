export default function Sample2_2() {
  const material = {
    name: '実習ノート',
    price: 280,
    imagePath: '/images/notebook.png'
  }

  const quantity = 2
  const amountClass = 'text-primary fw-bold'

  return (
    <main className="container mt-4">
      <h1>教材の注文金額</h1>

      <img src={material.imagePath} alt={material.name} width={180} />

      <p>教材名：{material.name}</p>
      <p>単価：{material.price}円</p>
      <p>注文数：{quantity}冊</p>

      <p className={amountClass}>小計：{material.price * quantity}円</p>
    </main>
  )
}
