import { Navigate, NavLink, Route, Routes } from 'react-router'
import Q6_1 from './components/Q6_1'

const samplePath = '/sample-6-1'

export default function App() {
  return (
    <>
      <nav className="container mt-3" aria-label="第6章の節を選ぶ">
        <p className="fw-semibold mb-2">第6章の確認演習</p>
        <ul className="nav nav-pills gap-2 pb-3 border-bottom">
          <li className="nav-item">
            <NavLink to={samplePath} className="nav-link">
              6.1 登録機能の実装
            </NavLink>
          </li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<Navigate to={samplePath} replace />} />
        <Route path={samplePath + '/*'} element={<Q6_1 />} />
      </Routes>
    </>
  )
}
