import { Navigate, NavLink, Route, Routes } from 'react-router'
import Sample5_2 from './components/Sample5_2'

const samplePath = '/sample-5-2'

export default function App() {
  return (
    <>
      <nav className="container mt-3" aria-label="第5章の節を選ぶ">
        <p className="fw-semibold mb-2">第5章の完成サンプル</p>
        <ul className="nav nav-pills gap-2 pb-3 border-bottom">
          <li className="nav-item">
            <NavLink to={samplePath} className="nav-link">
              5.2 全件検索機能の実装
            </NavLink>
          </li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<Navigate to={samplePath} replace />} />
        <Route path={samplePath + '/*'} element={<Sample5_2 />} />
      </Routes>
    </>
  )
}
