export default function Sample2_2() {
  const employee = {
    name: '加藤 陽子',
    department: '総務部',
    workLocation: '在宅勤務',
    photoUrl: '/images/profile.png',
    workLocationClass: 'text-success fw-bold'
  }

  return (
    <main className="container mt-4">
      <h1>社員情報</h1>
      <img src={employee.photoUrl} alt={employee.name} width={140} />

      <p>氏名：{employee.name}</p>
      <p>部署：{employee.department}</p>

      <p className={employee.workLocationClass}>出勤場所：{employee.workLocation}</p>
    </main>
  )
}
